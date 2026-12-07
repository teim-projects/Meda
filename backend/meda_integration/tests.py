from datetime import timedelta
from io import BytesIO
from unittest.mock import patch

from django.contrib.auth.models import User
from django.db import connection
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APIClient

from meda_integration.models import KusumSession, MedaSession
from meda_integration.services.kusum_auth_service import KusumAuthService
from meda_integration.services.meda_auth_service import MedaAuthService


class CredentialEncryptionAndDisconnectTests(TestCase):
    def test_meda_credentials_encrypted_in_db_and_wiped_on_disconnect(self):
        with patch.object(MedaAuthService, '_perform_login_api_call', return_value='meda-jwt-secret-1234567890'):
            session = MedaAuthService.connect_meda(
                static_token='static-secret-token-xyz',
                user_id='meda_user_1',
                password='SuperSecretPassword!',
            )

        # Model returns decrypted values in Python
        reloaded = MedaSession.objects.get(id=session.id)
        self.assertEqual(reloaded.static_token, 'static-secret-token-xyz')
        self.assertEqual(reloaded.password, 'SuperSecretPassword!')
        self.assertEqual(reloaded.jwt_token, 'meda-jwt-secret-1234567890')

        # Raw database row must hold encrypted ciphertext, never plaintext
        with connection.cursor() as cursor:
            cursor.execute(
                'SELECT static_token, password, jwt_token FROM meda_integration_medasession WHERE id = %s',
                [session.id],
            )
            raw_static, raw_pass, raw_jwt = cursor.fetchone()

        self.assertTrue(raw_static.startswith('enc::'))
        self.assertTrue(raw_pass.startswith('enc::'))
        self.assertTrue(raw_jwt.startswith('enc::'))
        self.assertNotIn('SuperSecretPassword!', raw_pass)
        self.assertNotIn('static-secret-token-xyz', raw_static)
        self.assertNotIn('meda-jwt-secret-1234567890', raw_jwt)

        # Disconnect must remove password, static_token, user_id, and jwt_token
        MedaAuthService.disconnect_meda()
        disconnected = MedaSession.objects.get(id=session.id)
        self.assertFalse(disconnected.is_connected)
        self.assertEqual(disconnected.password, '')
        self.assertEqual(disconnected.static_token, '')
        self.assertEqual(disconnected.user_id, '')
        self.assertEqual(disconnected.jwt_token, '')
        self.assertIsNone(disconnected.jwt_expires_at)

    def test_kusum_credentials_encrypted_in_db_and_wiped_on_disconnect(self):
        with patch.object(KusumAuthService, '_perform_login_api_call', return_value='kusum-bearer-secret-987654'):
            session = KusumAuthService.connect_kusum(
                username='kusum_user_1',
                password='KusumSecretPassword!',
            )

        reloaded = KusumSession.objects.get(id=session.id)
        self.assertEqual(reloaded.password, 'KusumSecretPassword!')
        self.assertEqual(reloaded.bearer_token, 'kusum-bearer-secret-987654')

        with connection.cursor() as cursor:
            cursor.execute(
                'SELECT password, bearer_token FROM meda_integration_kusumsession WHERE id = %s',
                [session.id],
            )
            raw_pass, raw_token = cursor.fetchone()

        self.assertTrue(raw_pass.startswith('enc::'))
        self.assertTrue(raw_token.startswith('enc::'))
        self.assertNotIn('KusumSecretPassword!', raw_pass)
        self.assertNotIn('kusum-bearer-secret-987654', raw_token)

        # Disconnect must remove password, username, and bearer_token
        KusumAuthService.disconnect_kusum()
        disconnected = KusumSession.objects.get(id=session.id)
        self.assertFalse(disconnected.is_connected)
        self.assertEqual(disconnected.password, '')
        self.assertEqual(disconnected.username, '')
        self.assertEqual(disconnected.bearer_token, '')
        self.assertIsNone(disconnected.token_expires_at)

    def test_legacy_plaintext_row_still_readable(self):
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO meda_integration_kusumsession
                (id, username, password, bearer_token, is_connected, updated_at)
                VALUES (1, 'legacy_user', 'legacy_plain_pw', 'legacy_token', 1, %s)
                """,
                [timezone.now() + timedelta(hours=1)],
            )
        obj = KusumSession.objects.get(id=1)
        self.assertEqual(obj.password, 'legacy_plain_pw')
        self.assertEqual(obj.bearer_token, 'legacy_token')


@override_settings(
    REST_FRAMEWORK={
        'DEFAULT_AUTHENTICATION_CLASSES': (
            'rest_framework_simplejwt.authentication.JWTAuthentication',
            'rest_framework.authentication.SessionAuthentication',
        ),
        'DEFAULT_PERMISSION_CLASSES': (
            'rest_framework.permissions.IsAuthenticated',
        ),
    }
)
class ApiProtectionTests(TestCase):
    def setUp(self):
        self.anon = APIClient()
        self.user = User.objects.create_user(username='normal', password='Password123!')
        self.staff = User.objects.create_user(username='staff', password='Password123!', is_staff=True)
        self.superuser = User.objects.create_superuser(username='super', email='super@test.com', password='Password123!')

        self.user_client = APIClient()
        self.user_client.force_authenticate(user=self.user)

        self.staff_client = APIClient()
        self.staff_client.force_authenticate(user=self.staff)

        self.super_client = APIClient()
        self.super_client.force_authenticate(user=self.superuser)

    def test_analytics_requires_authentication(self):
        self.assertEqual(self.anon.get('/api/energy/analytics/biomass/').status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(self.user_client.get('/api/energy/analytics/biomass/').status_code, status.HTTP_200_OK)

    def test_meda_admin_and_superuser_endpoints_enforced(self):
        # Anonymous rejected
        self.assertEqual(self.anon.get('/api/meda/auth/status/').status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertEqual(self.anon.post('/api/meda/fetch/', {}, format='json').status_code, status.HTTP_401_UNAUTHORIZED)

        # Normal user can view status & read-only credit notes, but cannot connect/fetch/view logs/debug
        self.assertEqual(self.user_client.get('/api/meda/auth/status/').status_code, status.HTTP_200_OK)
        self.assertEqual(self.user_client.get('/api/meda/credit-notes/').status_code, status.HTTP_200_OK)
        self.assertEqual(self.user_client.post('/api/meda/fetch/', {}, format='json').status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.user_client.post('/api/meda/auth/disconnect/').status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.user_client.get('/api/meda/request-logs/').status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.user_client.get('/api/meda/raw-records/').status_code, status.HTTP_403_FORBIDDEN)

        # Staff admin can view sync history / logs, but superuser-only endpoints reject staff
        self.assertEqual(self.staff_client.get('/api/meda/request-logs/').status_code, status.HTTP_200_OK)
        self.assertEqual(self.staff_client.get('/api/meda/auth/debug/').status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.staff_client.post('/api/meda/reparse/', {}, format='json').status_code, status.HTTP_403_FORBIDDEN)

        # Superuser can access debug
        self.assertEqual(self.super_client.get('/api/meda/auth/debug/').status_code, status.HTTP_200_OK)

    def test_upload_rejects_non_admin_and_invalid_extension(self):
        fake_file = BytesIO(b'not-an-excel')
        fake_file.name = 'payload.exe'

        self.assertEqual(
            self.user_client.post('/api/energy/upload/biomass/', {'file': fake_file}, format='multipart').status_code,
            status.HTTP_403_FORBIDDEN,
        )

        fake_file.seek(0)
        res = self.staff_client.post('/api/energy/upload/biomass/', {'file': fake_file}, format='multipart')
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)


class MedaViewSetOptimizationTests(TestCase):
    def setUp(self):
        from meda_integration.models import ApiSyncJob, EnergyCreditNote, KusumDistrictData

        self.staff_user = User.objects.create_user(username='meda_staff', password='Password123!', is_staff=True)
        self.client = APIClient()
        self.client.force_authenticate(user=self.staff_user)

        for idx in range(10):
            ApiSyncJob.objects.create(
                api_source='MEDA',
                from_month='01-2026',
                to_month='02-2026',
                status='COMPLETED',
                total_records=idx,
                created_by=self.staff_user,
            )

        KusumDistrictData.objects.create(
            district='Pune',
            division='Pune Division',
            scheme_type='MAHAURJA-KUSUM',
            beneficiaries_paid=120,
            number_of_established_pumps=95,
        )
        KusumDistrictData.objects.create(
            district='Nagpur',
            division='Nagpur Division',
            scheme_type='MAHAURJA-KUSUM',
            beneficiaries_paid=80,
            number_of_established_pumps=60,
        )

        EnergyCreditNote.objects.create(
            agreement_id='AG-001',
            nce_generator_code='NCE-101',
            generator_name='Sahyadri Solar',
            circle_name='Pune Circle',
            zone_name='West Zone',
            source='Solar',
        )

    def test_sync_jobs_no_n_plus_one_and_search_endpoints(self):
        from django.db import connection
        from django.test.utils import CaptureQueriesContext

        with CaptureQueriesContext(connection) as job_queries:
            res_jobs = self.client.get('/api/meda/sync-jobs/')
        self.assertEqual(res_jobs.status_code, status.HTTP_200_OK)
        self.assertEqual(res_jobs.data['count'], 10)
        # Paginated list with count + joined created_by select_related should stay <= 3 queries
        self.assertLessEqual(len(job_queries), 3)

        res_kusum = self.client.get('/api/meda/kusum/district-data/?search=Pune')
        self.assertEqual(res_kusum.status_code, status.HTTP_200_OK)
        self.assertEqual(res_kusum.data['count'], 1)
        self.assertEqual(res_kusum.data['results'][0]['district'], 'Pune')

        res_credit = self.client.get('/api/meda/credit-notes/?search=Sahyadri')
        self.assertEqual(res_credit.status_code, status.HTTP_200_OK)
        self.assertEqual(res_credit.data['count'], 1)
        self.assertEqual(res_credit.data['results'][0]['agreement_id'], 'AG-001')
