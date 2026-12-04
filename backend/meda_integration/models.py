from django.db import models
from django.contrib.auth.models import User
from meda_integration.crypto import EncryptedTextField

class MedaSession(models.Model):
    """
    Stores MEDA API credentials and JWT token encrypted on Django server.
    Ensures frontend never touches or handles the JWT manually.
    """
    static_token = EncryptedTextField(blank=True, default='')
    user_id = models.CharField(max_length=150, blank=True, default='')
    password = EncryptedTextField(blank=True, default='')
    jwt_token = EncryptedTextField(blank=True, null=True)
    jwt_expires_at = models.DateTimeField(blank=True, null=True)
    is_connected = models.BooleanField(default=False)
    last_login_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'MEDA Session'
        verbose_name_plural = 'MEDA Sessions'

    def __str__(self):
        return f"MEDA Session ({self.user_id}) - {'Connected' if self.is_connected else 'Disconnected'}"


class KusumSession(models.Model):
    """
    Stores KUSUM (Mahaurja) API credentials (username & password) and Bearer token encrypted on Django server.
    Ensures frontend never touches or handles the Bearer token manually.
    """
    username = models.CharField(max_length=150, blank=True, default='')
    password = EncryptedTextField(blank=True, default='')
    bearer_token = EncryptedTextField(blank=True, null=True)
    token_expires_at = models.DateTimeField(blank=True, null=True)
    is_connected = models.BooleanField(default=False)
    last_login_at = models.DateTimeField(blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'KUSUM Session'
        verbose_name_plural = 'KUSUM Sessions'

    def __str__(self):
        return f"KUSUM Session ({self.username}) - {'Connected' if self.is_connected else 'Disconnected'}"


class ApiSyncJob(models.Model):
    """
    Tracks complete MEDA & KUSUM data sync operations across multiple months or snapshots.
    """
    STATUS_CHOICES = (
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
        ('PARTIAL', 'Partial'),
        ('FAILED', 'Failed'),
    )

    api_source = models.CharField(max_length=50, default='MEDA')  # 'MEDA' or 'KUSUM'
    from_month = models.CharField(max_length=50, blank=True, default='')  # e.g., "01-2026" or "LIVE"
    to_month = models.CharField(max_length=50, blank=True, default='')    # e.g., "04-2026" or "LIVE"
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='IN_PROGRESS')
    total_months = models.IntegerField(default=0)
    total_records = models.IntegerField(default=0)
    success_count = models.IntegerField(default=0)
    failed_count = models.IntegerField(default=0)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='meda_sync_jobs')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'API Sync Job'
        verbose_name_plural = 'API Sync Jobs'

    def __str__(self):
        return f"[{self.api_source}] Sync Job #{self.id} ({self.from_month} to {self.to_month}) - {self.status}"


class ApiRequestLog(models.Model):
    """
    Logs all API requests made to MEDA / KUSUM endpoints.
    """
    sync_job = models.ForeignKey(ApiSyncJob, on_delete=models.CASCADE, related_name='request_logs', null=True, blank=True)
    api_source = models.CharField(max_length=50, default='MEDA')  # 'MEDA' or 'KUSUM'
    month = models.CharField(max_length=50, blank=True, default='')
    endpoint = models.CharField(max_length=255)
    request_method = models.CharField(max_length=10)
    request_url = models.TextField()
    request_headers = models.JSONField(default=dict, blank=True)
    request_body = models.JSONField(default=dict, null=True, blank=True)
    response_status = models.IntegerField(null=True, blank=True)
    response_time = models.FloatField(default=0.0, help_text="Duration in seconds")
    records_received = models.IntegerField(default=0)
    error_message = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'API Request Log'
        verbose_name_plural = 'API Request Logs'

    def __str__(self):
        return f"[{self.api_source}] Log {self.request_method} {self.endpoint} [{self.response_status}] - {self.created_at.strftime('%Y-%m-%d %H:%M')}"


class ApiRawRecord(models.Model):
    """
    Stores exact un-modified JSON objects returned by MEDA or KUSUM API.
    Every raw object becomes one row in this table.
    """
    request_log = models.ForeignKey(ApiRequestLog, on_delete=models.SET_NULL, null=True, blank=True, related_name='raw_records')
    api_source = models.CharField(max_length=50, default='MEDA')  # 'MEDA' or 'KUSUM'
    month = models.CharField(max_length=50, blank=True, default='')
    raw_json = models.JSONField()
    processed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'API Raw Record'
        verbose_name_plural = 'API Raw Records'

    def __str__(self):
        return f"[{self.api_source}] RawRecord #{self.id} ({self.month})"


class EnergyCreditNote(models.Model):
    """
    Normalized credit note record. Serves as the direct source for Power BI reports.
    Upserted based on (agreement_id, credit_note_from_date, credit_note_to_date).
    """
    raw_record = models.ForeignKey(ApiRawRecord, on_delete=models.SET_NULL, null=True, blank=True, related_name='credit_notes')
    zone_name = models.CharField(max_length=150, blank=True, default='')
    circle_name = models.CharField(max_length=150, blank=True, default='')
    substation_code = models.CharField(max_length=100, blank=True, default='')
    substation_name = models.CharField(max_length=200, blank=True, default='')
    feeder_code = models.CharField(max_length=100, blank=True, default='')
    generator_name = models.CharField(max_length=255, blank=True, default='')
    source = models.CharField(max_length=100, blank=True, default='')
    agreement_capacity = models.DecimalField(max_digits=12, decimal_places=3, null=True, blank=True)
    nce_generator_code = models.CharField(max_length=100, db_index=True)
    metering_point_id = models.CharField(max_length=100, blank=True, default='')
    agreement_id = models.CharField(max_length=100, db_index=True)
    agreement_type = models.CharField(max_length=100, blank=True, default='')
    agreement_type_description = models.CharField(max_length=255, blank=True, default='')
    credit_note_type = models.CharField(max_length=100, blank=True, default='')
    date_of_commission = models.DateField(null=True, blank=True)
    credit_note_from_date = models.DateField(null=True, blank=True, db_index=True)
    credit_note_to_date = models.DateField(null=True, blank=True, db_index=True)
    kwh_unit = models.DecimalField(max_digits=15, decimal_places=3, null=True, blank=True)
    kwh_rate = models.DecimalField(max_digits=10, decimal_places=4, null=True, blank=True)
    kwh_charges = models.DecimalField(max_digits=15, decimal_places=2, null=True, blank=True)
    rkvah_unit = models.DecimalField(max_digits=15, decimal_places=3, null=True, blank=True)
    rkvah_rate = models.DecimalField(max_digits=10, decimal_places=4, null=True, blank=True)
    rkvah_charges = models.DecimalField(max_digits=15, decimal_places=2, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-credit_note_from_date', '-created_at']
        verbose_name = 'Energy Credit Note'
        verbose_name_plural = 'Energy Credit Notes'
        indexes = [
            models.Index(fields=['agreement_id']),
            models.Index(fields=['nce_generator_code']),
            models.Index(fields=['credit_note_from_date']),
            models.Index(fields=['credit_note_to_date']),
            models.Index(fields=['agreement_id', 'credit_note_from_date', 'credit_note_to_date']),
        ]

    def __str__(self):
        return f"CreditNote #{self.agreement_id} ({self.credit_note_from_date} to {self.credit_note_to_date})"


class KusumDistrictData(models.Model):
    """
    Normalized KUSUM District-wise live pump and beneficiary data from Mahaurja API.
    Upserted based on (district, scheme_type).
    """
    raw_record = models.ForeignKey(ApiRawRecord, on_delete=models.SET_NULL, null=True, blank=True, related_name='kusum_district_records')
    sync_job = models.ForeignKey(ApiSyncJob, on_delete=models.SET_NULL, null=True, blank=True, related_name='kusum_records')
    district = models.CharField(max_length=150, db_index=True)
    scheme_type = models.CharField(max_length=150, default='MAHAURJA-KUSUM', db_index=True)
    division = models.CharField(max_length=150, blank=True, default='', db_index=True)
    beneficiaries_paid = models.IntegerField(default=0)
    beneficiaries_selected_by_suppliers = models.IntegerField(default=0)
    number_of_established_pumps = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['division', 'district']
        verbose_name = 'KUSUM District Data'
        verbose_name_plural = 'KUSUM District Data'
        indexes = [
            models.Index(fields=['district', 'scheme_type']),
            models.Index(fields=['division']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        return f"{self.district} ({self.scheme_type}) - Pumps: {self.number_of_established_pumps}"
