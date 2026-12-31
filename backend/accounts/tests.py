from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from django.contrib.auth.models import User
from .models import Category, Staff

class AccountCategoryTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='catadmin',
            email='catadmin@meda.gov.in',
            password='SecretPassword123'
        )
        self.regular_user = User.objects.create_user(
            username='regularuser',
            email='user@meda.gov.in',
            password='SecretPassword123'
        )
        self.client.force_authenticate(user=self.admin)
        self.category = Category.objects.create(
            name='Solar Engineering',
            description='Solar project management'
        )

    def test_categories_require_admin_auth(self):
        anon_client = APIClient()
        self.assertEqual(anon_client.get('/api/accounts/categories/').status_code, status.HTTP_401_UNAUTHORIZED)

        user_client = APIClient()
        user_client.force_authenticate(user=self.regular_user)
        self.assertEqual(user_client.get('/api/accounts/categories/').status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(user_client.get('/api/accounts/staff/').status_code, status.HTTP_403_FORBIDDEN)

    def test_list_categories(self):
        response = self.client.get('/api/accounts/categories/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data), 1)

    def test_create_category(self):
        data = {'name': 'Wind Power', 'description': 'Wind farm operations'}
        response = self.client.post('/api/accounts/categories/', data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'Wind Power')

    def test_update_category(self):
        data = {'name': 'Solar & Renewable Engineering', 'description': 'Updated description'}
        response = self.client.put(f'/api/accounts/categories/{self.category.id}/', data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], 'Solar & Renewable Engineering')

    def test_delete_category(self):
        response = self.client.delete(f'/api/accounts/categories/{self.category.id}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Category.objects.filter(id=self.category.id).exists())


class AuthenticationTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.superuser = User.objects.create_superuser(
            username='adminuser',
            email='admin@meda.gov.in',
            password='SecretPassword123'
        )

    def _get_captcha_pair(self):
        from django.core.signing import TimestampSigner
        res = self.client.get('/api/accounts/captcha/')
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        captcha_id = res.data['captcha_id']
        self.assertTrue(res.data['image'].startswith('data:image/svg+xml;base64,'))
        unsigned = TimestampSigner(salt='meda-login-captcha').unsign(captcha_id)
        _, code = unsigned.split(':', 1)
        return captcha_id, code

    def test_login_with_username(self):
        captcha_id, code = self._get_captcha_pair()
        data = {
            'username': 'adminuser',
            'password': 'SecretPassword123',
            'captcha_id': captcha_id,
            'captcha_code': code.lower(),
        }
        response = self.client.post('/api/accounts/login/', data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)

    def test_login_with_email(self):
        captcha_id, code = self._get_captcha_pair()
        data = {
            'username': 'admin@meda.gov.in',
            'password': 'SecretPassword123',
            'captcha_id': captcha_id,
            'captcha_code': code,
        }
        response = self.client.post('/api/accounts/login/', data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertEqual(response.data['user']['username'], 'adminuser')

    def test_login_rejects_invalid_and_replayed_captcha(self):
        captcha_id, code = self._get_captcha_pair()
        bad_res = self.client.post(
            '/api/accounts/login/',
            {
                'username': 'adminuser',
                'password': 'SecretPassword123',
                'captcha_id': captcha_id,
                'captcha_code': 'WRONG1',
            },
            format='json',
        )
        self.assertEqual(bad_res.status_code, status.HTTP_400_BAD_REQUEST)

        # Even with the right code afterwards, replaying the consumed nonce must fail
        replay_res = self.client.post(
            '/api/accounts/login/',
            {
                'username': 'adminuser',
                'password': 'SecretPassword123',
                'captcha_id': captcha_id,
                'captcha_code': code,
            },
            format='json',
        )
        self.assertEqual(replay_res.status_code, status.HTTP_400_BAD_REQUEST)

    def test_non_superuser_cannot_login(self):
        User.objects.create_user(
            username='normaluser',
            email='normal@meda.gov.in',
            password='SecretPassword123',
            is_staff=True,
            is_superuser=False,
        )
        captcha_id, code = self._get_captcha_pair()
        res = self.client.post(
            '/api/accounts/login/',
            {
                'username': 'normaluser',
                'password': 'SecretPassword123',
                'captcha_id': captcha_id,
                'captcha_code': code,
            },
            format='json',
        )
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)


class AccountOptimizationTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='opt_cat_admin',
            email='optcat@meda.gov.in',
            password='SecretPassword123'
        )
        self.client.force_authenticate(user=self.admin)

        for idx in range(8):
            cat = Category.objects.create(name=f'OptCat {idx}', description=f'Dept {idx}')
            for s_idx in range(3):
                Staff.objects.create(
                    name=f'Member {idx}-{s_idx}',
                    email=f'member_{idx}_{s_idx}@meda.gov.in',
                    category=cat,
                    role='Engineer',
                    status='Active',
                )

    def test_categories_and_staff_no_n_plus_one_and_search(self):
        from django.db import connection
        from django.test.utils import CaptureQueriesContext

        with CaptureQueriesContext(connection) as cat_queries:
            cat_res = self.client.get('/api/accounts/categories/')
        self.assertEqual(cat_res.status_code, status.HTTP_200_OK)
        self.assertIsInstance(cat_res.data, list)
        self.assertEqual(len(cat_res.data), 8)
        self.assertEqual(cat_res.data[0]['staff_count'], 3)
        self.assertLessEqual(len(cat_queries), 2)

        cat_search = self.client.get('/api/accounts/categories/?search=OptCat 5&limit=2')
        self.assertEqual(cat_search.status_code, status.HTTP_200_OK)
        self.assertEqual(len(cat_search.data), 1)
        self.assertEqual(cat_search.data[0]['name'], 'OptCat 5')

        with CaptureQueriesContext(connection) as staff_queries:
            staff_res = self.client.get('/api/accounts/staff/')
        self.assertEqual(staff_res.status_code, status.HTTP_200_OK)
        self.assertIsInstance(staff_res.data, list)
        self.assertEqual(len(staff_res.data), 24)
        self.assertTrue(staff_res.data[0]['category_name'].startswith('OptCat'))
        self.assertLessEqual(len(staff_queries), 2)

        staff_search = self.client.get('/api/accounts/staff/?search=Member 3&limit=2')
        self.assertEqual(staff_search.status_code, status.HTTP_200_OK)
        self.assertEqual(len(staff_search.data), 2)
