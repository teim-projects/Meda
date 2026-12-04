import logging
from meda_integration.models import ApiRawRecord, KusumDistrictData

logger = logging.getLogger(__name__)

class KusumParser:
    @staticmethod
    def parse_int(val, default=0):
        """
        Safely converts string or number to integer, stripping commas and whitespace.
        """
        if val is None or val == '':
            return default
        try:
            clean = str(val).replace(',', '').strip()
            return int(float(clean))
        except Exception:
            return default

    @classmethod
    def parse_and_store_records(cls, raw_data_list, request_log=None, sync_job=None):
        """
        Stores every raw JSON item into ApiRawRecord (api_source='KUSUM'),
        then normalizes and upserts into KusumDistrictData.
        """
        success_count = 0
        failed_count = 0

        if not raw_data_list or not isinstance(raw_data_list, list):
            logger.warning("Empty or invalid raw data list provided to KusumParser.")
            return 0, 0

        for idx, item in enumerate(raw_data_list):
            if not isinstance(item, dict):
                logger.warning(f"Skipping non-dict raw item at index {idx}: {item}")
                failed_count += 1
                continue

            # 1. Save verbatim into ApiRawRecord
            raw_record = None
            try:
                raw_record = ApiRawRecord.objects.create(
                    request_log=request_log,
                    api_source='KUSUM',
                    month='LIVE',
                    raw_json=item,
                    processed=False
                )
            except Exception as e:
                logger.error(f"Failed to create ApiRawRecord for KUSUM item #{idx}: {e}")

            # 2. Extract and sanitize structured fields
            try:
                district = str(item.get("District") or item.get("district") or "").strip()
                scheme_type = str(item.get("SchemeType") or item.get("schemeType") or "MAHAURJA-KUSUM").strip()
                division = str(item.get("Division") or item.get("division") or "").strip()

                if not district:
                    logger.warning(f"Item #{idx} missing District field. Skipping normalization.")
                    failed_count += 1
                    continue

                beneficiaries_paid = cls.parse_int(
                    item.get("BeneficiariesPaid") or item.get("beneficiariesPaid")
                )
                beneficiaries_selected = cls.parse_int(
                    item.get("BeneficiariesSelectedBySuppliers") or item.get("beneficiariesSelectedBySuppliers")
                )
                pumps_established = cls.parse_int(
                    item.get("NumberOfEstablishedPumps") or item.get("numberOfEstablishedPumps")
                )

                # 3. Upsert into KusumDistrictData
                record_obj, created = KusumDistrictData.objects.update_or_create(
                    district=district,
                    scheme_type=scheme_type,
                    defaults={
                        'raw_record': raw_record,
                        'sync_job': sync_job,
                        'division': division,
                        'beneficiaries_paid': beneficiaries_paid,
                        'beneficiaries_selected_by_suppliers': beneficiaries_selected,
                        'number_of_established_pumps': pumps_established,
                    }
                )

                # Mark raw record as processed
                if raw_record:
                    raw_record.processed = True
                    raw_record.save(update_fields=['processed'])

                success_count += 1

            except Exception as parse_err:
                logger.error(f"Failed to parse and store KusumDistrictData for item #{idx}: {parse_err}")
                failed_count += 1

        logger.info(f"KusumParser complete: {success_count} stored successfully, {failed_count} failed.")
        return success_count, failed_count
