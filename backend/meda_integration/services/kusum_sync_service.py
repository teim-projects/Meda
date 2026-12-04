import logging
from django.utils import timezone
from meda_integration.models import ApiSyncJob
from meda_integration.services.kusum_fetch_service import KusumFetchService
from meda_integration.services.kusum_parser import KusumParser

logger = logging.getLogger(__name__)

class KusumSyncService:
    @classmethod
    def run_sync_job(cls, user=None):
        """
        Orchestrates full KUSUM district-wise data sync operation.
        Creates and updates ApiSyncJob with api_source='KUSUM'.
        """
        sync_job = ApiSyncJob.objects.create(
            api_source='KUSUM',
            from_month='LIVE',
            to_month='LIVE',
            status='IN_PROGRESS',
            total_months=1,
            created_by=user if (user and user.is_authenticated) else None
        )

        try:
            logger.info(f"Starting KUSUM SyncJob #{sync_job.id}")
            raw_data_list, request_log = KusumFetchService.fetch_district_data(sync_job=sync_job)

            if raw_data_list:
                success_cnt, failed_cnt = KusumParser.parse_and_store_records(
                    raw_data_list=raw_data_list,
                    request_log=request_log,
                    sync_job=sync_job
                )

                records_cnt = len(raw_data_list)
                sync_job.total_records = records_cnt
                sync_job.success_count = success_cnt
                sync_job.failed_count = failed_cnt

                if failed_cnt == 0 and success_cnt > 0:
                    sync_job.status = 'COMPLETED'
                elif success_cnt > 0 and failed_cnt > 0:
                    sync_job.status = 'PARTIAL'
                else:
                    sync_job.status = 'FAILED'
            else:
                logger.warning(f"No records received for KUSUM SyncJob #{sync_job.id}")
                sync_job.total_records = 0
                sync_job.success_count = 0
                sync_job.failed_count = 1
                sync_job.status = 'FAILED'

            sync_job.completed_at = timezone.now()
            sync_job.save()
            logger.info(f"KUSUM SyncJob #{sync_job.id} finished with status: {sync_job.status}")

        except Exception as job_err:
            logger.exception(f"KUSUM SyncJob #{sync_job.id} failed: {job_err}")
            sync_job.status = 'FAILED'
            sync_job.completed_at = timezone.now()
            sync_job.save()
            raise job_err

        return sync_job
