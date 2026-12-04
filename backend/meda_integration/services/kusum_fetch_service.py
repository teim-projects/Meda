import logging
import time
import requests
from django.utils import timezone
from meda_integration.models import ApiRequestLog
from meda_integration.services.kusum_auth_service import KusumAuthService

logger = logging.getLogger(__name__)

KUSUM_FETCH_URL = "https://kusum.mahaurja.com/cm_dashboard_api/getDistrictWiseData"

class KusumFetchService:
    @classmethod
    def fetch_district_data(cls, sync_job=None):
        """
        Fetches KUSUM district-wise data from Mahaurja API.
        Automatically uses stored Bearer token and auto-renews login if expired.
        Logs every request into ApiRequestLog with api_source='KUSUM'.
        """
        try:
            token = KusumAuthService.get_valid_token()
        except Exception as e:
            logger.error(f"Failed to get valid KUSUM token: {e}")
            raise

        headers = {
            "Authorization": f"Bearer {token}",
            "Accept": "application/json",
        }

        start_time = time.time()
        response_status = None
        records_received = 0
        error_message = None
        raw_data = None

        try:
            logger.info("Fetching KUSUM district-wise data...")
            response = requests.get(KUSUM_FETCH_URL, headers=headers, timeout=60)
            elapsed_time = round(time.time() - start_time, 3)
            response_status = response.status_code

            logger.info(f"KUSUM Fetch Response Status: {response_status} in {elapsed_time}s")

            # Handle 401 Unauthorized (Force re-login and retry once)
            if response_status == 401 or (response.status_code == 200 and 'token not found' in response.text.lower()):
                logger.warning("Token unauthorized/expired from KUSUM. Attempting force re-login & retry...")
                from meda_integration.models import KusumSession
                ks = KusumSession.objects.filter(id=1, is_connected=True).first()
                if ks and ks.username and ks.password:
                    new_session = KusumAuthService.connect_kusum(ks.username, ks.password)
                    new_token = new_session.bearer_token
                    headers["Authorization"] = f"Bearer {new_token}"
                    
                    retry_start = time.time()
                    response = requests.get(KUSUM_FETCH_URL, headers=headers, timeout=60)
                    elapsed_time = round(time.time() - retry_start, 3)
                    response_status = response.status_code

            if response_status != 200:
                error_message = f"HTTP {response_status}: {response.text[:300]}"
                logger.error(f"KUSUM API returned non-200: {error_message}")
                raise ValueError(error_message)

            resp_json = response.json()
            
            # Inspect structure: list vs dict with data key
            if isinstance(resp_json, list):
                raw_data = resp_json
            elif isinstance(resp_json, dict):
                if resp_json.get("status", "").lower() in ("error", "failed"):
                    raise ValueError(f"KUSUM API Error: {resp_json.get('message', 'Unknown error')}")
                raw_data = resp_json.get("data") or resp_json.get("DistrictWiseData") or resp_json.get("result") or [resp_json]

            if not isinstance(raw_data, list):
                raw_data = [raw_data] if raw_data else []

            records_received = len(raw_data)
            logger.info(f"Successfully received {records_received} KUSUM district records.")

        except requests.exceptions.RequestException as req_err:
            elapsed_time = round(time.time() - start_time, 3)
            error_message = f"Network Error: {str(req_err)}"
            logger.error(error_message)
            raise ValueError(error_message)
        except Exception as exc:
            elapsed_time = round(time.time() - start_time, 3)
            error_message = str(exc)
            logger.error(f"Error fetching KUSUM data: {error_message}")
            raise
        finally:
            # Create sanitized audit log
            sanitized_headers = {**headers, "Authorization": "Bearer ***REDACTED***"}
            try:
                request_log = ApiRequestLog.objects.create(
                    sync_job=sync_job,
                    api_source='KUSUM',
                    month='LIVE',
                    endpoint='/cm_dashboard_api/getDistrictWiseData',
                    request_method='GET',
                    request_url=KUSUM_FETCH_URL,
                    request_headers=sanitized_headers,
                    request_body={},
                    response_status=response_status,
                    response_time=elapsed_time,
                    records_received=records_received,
                    error_message=error_message
                )
            except Exception as log_err:
                logger.error(f"Failed to write KUSUM ApiRequestLog: {log_err}")
                request_log = None

        return raw_data, request_log
