from django.urls import path, include
from rest_framework.routers import DefaultRouter
from meda_integration.views import (
    # MEDA
    ConnectMedaView,
    DisconnectMedaView,
    MedaStatusView,
    FetchDataView,
    MedaSessionDebugView,
    ReparseRawRecordsView,
    EnergyCreditNoteViewSet,
    # KUSUM
    ConnectKusumView,
    DisconnectKusumView,
    KusumStatusView,
    FetchKusumDataView,
    KusumDistrictDataViewSet,
    # Shared / Audit
    ApiSyncJobViewSet,
    ApiRequestLogViewSet,
    ApiRawRecordViewSet,
)

router = DefaultRouter()
router.register(r'sync-jobs', ApiSyncJobViewSet, basename='sync-jobs')
router.register(r'request-logs', ApiRequestLogViewSet, basename='request-logs')
router.register(r'raw-records', ApiRawRecordViewSet, basename='raw-records')
router.register(r'credit-notes', EnergyCreditNoteViewSet, basename='credit-notes')
router.register(r'kusum/district-data', KusumDistrictDataViewSet, basename='kusum-district-data')

urlpatterns = [
    # MEDA Endpoints
    path('auth/connect/', ConnectMedaView.as_view(), name='meda-auth-connect'),
    path('auth/disconnect/', DisconnectMedaView.as_view(), name='meda-auth-disconnect'),
    path('auth/status/', MedaStatusView.as_view(), name='meda-auth-status'),
    path('fetch/', FetchDataView.as_view(), name='meda-fetch'),
    path('reparse/', ReparseRawRecordsView.as_view(), name='meda-reparse'),
    path('auth/debug/', MedaSessionDebugView.as_view(), name='meda-auth-debug'),

    # KUSUM Endpoints
    path('kusum/auth/connect/', ConnectKusumView.as_view(), name='kusum-auth-connect'),
    path('kusum/auth/disconnect/', DisconnectKusumView.as_view(), name='kusum-auth-disconnect'),
    path('kusum/auth/status/', KusumStatusView.as_view(), name='kusum-auth-status'),
    path('kusum/fetch/', FetchKusumDataView.as_view(), name='kusum-fetch'),

    path('', include(router.urls)),
]
