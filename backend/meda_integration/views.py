import logging
from django.conf import settings
from rest_framework import viewsets, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from rest_framework.filters import SearchFilter, OrderingFilter

from meda_integration.models import (
    ApiSyncJob,
    ApiRequestLog,
    ApiRawRecord,
    EnergyCreditNote,
    KusumDistrictData,
    MedaSession,
    KusumSession
)
from meda_integration.serializers import (
    MedaConnectSerializer,
    MedaSessionStatusSerializer,
    FetchDataRequestSerializer,
    KusumConnectSerializer,
    KusumSessionStatusSerializer,
    KusumDistrictDataSerializer,
    ApiSyncJobSerializer,
    ApiRequestLogSerializer,
    ApiRawRecordSerializer,
    EnergyCreditNoteSerializer
)
from meda_integration.services.meda_auth_service import MedaAuthService
from meda_integration.services.meda_sync_service import MedaSyncService
from meda_integration.services.kusum_auth_service import KusumAuthService
from meda_integration.services.kusum_sync_service import KusumSyncService

logger = logging.getLogger(__name__)

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100


class IsSuperUser(permissions.BasePermission):
    """Restricts access strictly to authenticated Django superusers."""

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_superuser)


# ============================================================
# MEDA VIEWS
# ============================================================

class ConnectMedaView(APIView):
    """
    Connects to MEDA API using Static Token, User ID, and Password.
    Stores encrypted credentials and JWT on Django backend and returns success.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]
    throttle_scope = 'login'

    def post(self, request):
        serializer = MedaConnectSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        try:
            session = MedaAuthService.connect_meda(
                static_token=data['static_token'],
                user_id=data['user_id'],
                password=data['password']
            )
            status_data = MedaAuthService.get_session_status()
            return Response({
                "success": True,
                "message": "Connected to MEDA API successfully.",
                "status": status_data
            }, status=status.HTTP_200_OK)
        except Exception as e:
            logger.exception("Error connecting to MEDA API")
            return Response({
                "success": False,
                "message": str(e)
            }, status=status.HTTP_400_BAD_REQUEST)


class DisconnectMedaView(APIView):
    """
    Disconnects active MEDA session and removes stored credentials.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]

    def post(self, request):
        try:
            MedaAuthService.disconnect_meda()
            return Response({
                "success": True,
                "message": "MEDA session disconnected successfully.",
                "status": MedaAuthService.get_session_status()
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"success": False, "message": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class MedaStatusView(APIView):
    """
    Returns connection and token status details for MEDA API.
    Requires Django Superuser JWT authentication.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        status_data = MedaAuthService.get_session_status()
        serializer = MedaSessionStatusSerializer(status_data)
        return Response(serializer.data, status=status.HTTP_200_OK)


class FetchDataView(APIView):
    """
    Fetches credit notes from MEDA for requested month range (e.g., Jan 2026 to Apr 2026).
    Backend automatically manages MEDA JWT re-authentication if token is expired.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]
    throttle_scope = 'sync'

    def post(self, request):
        serializer = FetchDataRequestSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        from_month = data['from_month']
        to_month = data['to_month']

        try:
            sync_job = MedaSyncService.run_sync_job(
                from_month_str=from_month,
                to_month_str=to_month,
                user=request.user if (request.user and request.user.is_authenticated) else None
            )
            job_serializer = ApiSyncJobSerializer(sync_job)
            return Response({
                "success": True,
                "message": f"Data fetched successfully for range {from_month} to {to_month}.",
                "sync_job": job_serializer.data
            }, status=status.HTTP_200_OK)
        except PermissionError as perm_err:
            return Response({
                "success": False,
                "message": str(perm_err),
                "code": "AUTHENTICATION_REQUIRED"
            }, status=status.HTTP_401_UNAUTHORIZED)
        except Exception as exc:
            logger.exception("Error executing fetch data job")
            return Response({
                "success": False,
                "message": f"Fetch process failed: {str(exc)}" if settings.DEBUG else "Fetch process failed due to an internal error."
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# ============================================================
# KUSUM VIEWS
# ============================================================

class ConnectKusumView(APIView):
    """
    Connects to KUSUM API using Username and Password.
    Generates Bearer token, stores encrypted credentials on Django backend and returns success.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]
    throttle_scope = 'login'

    def post(self, request):
        serializer = KusumConnectSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        try:
            session = KusumAuthService.connect_kusum(
                username=data['username'],
                password=data['password']
            )
            status_data = KusumAuthService.get_session_status()
            return Response({
                "success": True,
                "message": "Connected to KUSUM API successfully.",
                "status": status_data
            }, status=status.HTTP_200_OK)
        except Exception as e:
            logger.exception("Error connecting to KUSUM API")
            return Response({
                "success": False,
                "message": str(e)
            }, status=status.HTTP_400_BAD_REQUEST)


class DisconnectKusumView(APIView):
    """
    Disconnects active KUSUM session and removes stored credentials.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]

    def post(self, request):
        try:
            KusumAuthService.disconnect_kusum()
            return Response({
                "success": True,
                "message": "KUSUM session disconnected successfully.",
                "status": KusumAuthService.get_session_status()
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"success": False, "message": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class KusumStatusView(APIView):
    """
    Returns connection and token status details for KUSUM API.
    Requires Django Superuser JWT authentication.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        status_data = KusumAuthService.get_session_status()
        serializer = KusumSessionStatusSerializer(status_data)
        return Response(serializer.data, status=status.HTTP_200_OK)


class FetchKusumDataView(APIView):
    """
    Fetches district-wise pumps and beneficiary data from KUSUM API.
    Backend automatically manages KUSUM Bearer token re-authentication if token is expired.
    Requires Django Admin JWT authentication.
    """
    permission_classes = [permissions.IsAdminUser]
    throttle_scope = 'sync'

    def post(self, request):
        try:
            sync_job = KusumSyncService.run_sync_job(
                user=request.user if (request.user and request.user.is_authenticated) else None
            )
            job_serializer = ApiSyncJobSerializer(sync_job)
            return Response({
                "success": True,
                "message": f"KUSUM district data fetched successfully ({sync_job.success_count} districts synchronized).",
                "sync_job": job_serializer.data
            }, status=status.HTTP_200_OK)
        except PermissionError as perm_err:
            return Response({
                "success": False,
                "message": str(perm_err),
                "code": "AUTHENTICATION_REQUIRED"
            }, status=status.HTTP_401_UNAUTHORIZED)
        except Exception as exc:
            logger.exception("Error executing KUSUM fetch job")
            return Response({
                "success": False,
                "message": f"KUSUM fetch failed: {str(exc)}" if settings.DEBUG else "KUSUM fetch failed due to an internal error."
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class KusumDistrictDataViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing Normalized KUSUM District-wise live data.
    Requires Django Superuser JWT authentication.
    """
    queryset = KusumDistrictData.objects.all().order_by('division', 'district')
    serializer_class = KusumDistrictDataSerializer
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = StandardResultsSetPagination
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['district', 'division', 'scheme_type']
    ordering_fields = [
        'id',
        'district',
        'division',
        'beneficiaries_paid',
        'beneficiaries_selected_by_suppliers',
        'number_of_established_pumps',
        'updated_at'
    ]


# ============================================================
# SHARED VIEWSETS (AUDIT & RAW LOGS)
# ============================================================

class ApiSyncJobViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing Sync History jobs (filtered optionally by api_source).
    Requires Django Admin JWT authentication.
    """
    serializer_class = ApiSyncJobSerializer
    permission_classes = [permissions.IsAdminUser]
    pagination_class = StandardResultsSetPagination
    filter_backends = [OrderingFilter]
    ordering_fields = ['id', 'created_at', 'status', 'total_records']

    def get_queryset(self):
        qs = ApiSyncJob.objects.select_related('created_by').order_by('-created_at')
        api_source = self.request.query_params.get('api_source')
        if api_source and api_source.upper() != 'ALL':
            qs = qs.filter(api_source__iexact=api_source)
        return qs


class ApiRequestLogViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing API Request Logs (filtered optionally by api_source).
    Requires Django Admin JWT authentication.
    """
    serializer_class = ApiRequestLogSerializer
    permission_classes = [permissions.IsAdminUser]
    pagination_class = StandardResultsSetPagination
    filter_backends = [OrderingFilter]
    ordering_fields = ['id', 'created_at', 'response_status', 'response_time']

    def get_queryset(self):
        qs = ApiRequestLog.objects.select_related('sync_job').order_by('-created_at')
        api_source = self.request.query_params.get('api_source')
        if api_source and api_source.upper() != 'ALL':
            qs = qs.filter(api_source__iexact=api_source)
        return qs


class ApiRawRecordViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing Raw JSON Records (filtered optionally by api_source).
    Requires Django Admin JWT authentication.
    """
    serializer_class = ApiRawRecordSerializer
    permission_classes = [permissions.IsAdminUser]
    pagination_class = StandardResultsSetPagination
    filter_backends = [OrderingFilter]
    ordering_fields = ['id', 'created_at', 'month', 'processed']

    def get_queryset(self):
        qs = ApiRawRecord.objects.select_related('request_log').order_by('-created_at')
        api_source = self.request.query_params.get('api_source')
        if api_source and api_source.upper() != 'ALL':
            qs = qs.filter(api_source__iexact=api_source)
        return qs


class EnergyCreditNoteViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing Normalized Energy Credit Notes (Power BI Source).
    Requires Django Superuser JWT authentication.
    """
    queryset = EnergyCreditNote.objects.all().order_by('-credit_note_from_date', '-created_at')
    serializer_class = EnergyCreditNoteSerializer
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = StandardResultsSetPagination
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['agreement_id', 'generator_name', 'nce_generator_code', 'circle_name', 'zone_name', 'source']
    ordering_fields = [
        'id',
        'credit_note_from_date',
        'credit_note_to_date',
        'agreement_id',
        'nce_generator_code',
        'created_at'
    ]


class MedaSessionDebugView(APIView):
    """
    Debug endpoint to check session status for administration.
    Requires Django Superuser JWT authentication.
    """
    permission_classes = [IsSuperUser]

    def get(self, request):
        meda_sess = MedaSession.objects.filter(id=1).first()
        kusum_sess = KusumSession.objects.filter(id=1).first()
        return Response({
            'meda': {
                'exists': bool(meda_sess),
                'user_id': meda_sess.user_id if meda_sess else None,
                'is_connected': meda_sess.is_connected if meda_sess else False,
                'has_jwt': bool(meda_sess.jwt_token) if meda_sess else False,
            },
            'kusum': {
                'exists': bool(kusum_sess),
                'username': kusum_sess.username if kusum_sess else None,
                'is_connected': kusum_sess.is_connected if kusum_sess else False,
                'has_token': bool(kusum_sess.bearer_token) if kusum_sess else False,
            }
        })


class ReparseRawRecordsView(APIView):
    """
    Re-parses all stored ApiRawRecords into EnergyCreditNote without deduplication.
    Optionally accepts clear=true to reset EnergyCreditNote first.
    Requires Django Superuser JWT authentication.
    """
    permission_classes = [IsSuperUser]
    throttle_scope = 'sync'

    def post(self, request):
        from meda_integration.services.meda_parser import MedaParser
        clear_existing = request.data.get('clear', False) or request.query_params.get('clear', 'false').lower() == 'true'
        try:
            success_count, failed_count = MedaParser.reparse_all_raw_records(clear_existing=clear_existing)
            return Response({
                "success": True,
                "message": f"Re-parsed raw records: {success_count} created, {failed_count} failed.",
                "success_count": success_count,
                "failed_count": failed_count,
                "total_notes": EnergyCreditNote.objects.count()
            }, status=status.HTTP_200_OK)
        except Exception as e:
            logger.exception("Error re-parsing raw records")
            return Response(
                {"success": False, "message": str(e) if settings.DEBUG else "Failed to re-parse raw records."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )