import base64
import hashlib
import logging

from cryptography.fernet import Fernet, InvalidToken
from django.conf import settings
from django.db import models

logger = logging.getLogger(__name__)

ENCRYPTED_PREFIX = 'enc::'


def _get_fernet() -> Fernet:
    """
    Build a Fernet instance from API_ENCRYPTION_KEY (preferred) or fall back
    to a domain-separated SHA-256 key derived from SECRET_KEY.
    """
    raw_key = getattr(settings, 'API_ENCRYPTION_KEY', '') or ''
    if raw_key:
        try:
            key_bytes = raw_key.encode('utf-8')
            Fernet(key_bytes)
            return Fernet(key_bytes)
        except Exception:
            derived = hashlib.sha256(b'meda-api-credential-key:' + raw_key.encode('utf-8')).digest()
            return Fernet(base64.urlsafe_b64encode(derived))

    derived = hashlib.sha256(
        b'meda-api-credential-fallback:' + settings.SECRET_KEY.encode('utf-8')
    ).digest()
    return Fernet(base64.urlsafe_b64encode(derived))


def encrypt_value(value):
    """Encrypts non-empty strings using Fernet with an `enc::` marker."""
    if value is None or value == '':
        return value
    text = str(value)
    if text.startswith(ENCRYPTED_PREFIX):
        return text
    token = _get_fernet().encrypt(text.encode('utf-8')).decode('utf-8')
    return f'{ENCRYPTED_PREFIX}{token}'


def decrypt_value(value):
    """
    Decrypts strings marked with `enc::`. Legacy plaintext values are returned
    as-is so existing rows continue working until re-saved.
    """
    if value is None or value == '':
        return value
    text = str(value)
    if not text.startswith(ENCRYPTED_PREFIX):
        return text
    token = text[len(ENCRYPTED_PREFIX):].encode('utf-8')
    try:
        return _get_fernet().decrypt(token).decode('utf-8')
    except InvalidToken as exc:
        logger.error('Unable to decrypt stored API credential; encryption key may have changed.')
        raise ValueError(
            'Stored API credentials could not be decrypted. Please disconnect and reconnect the API.'
        ) from exc


class EncryptedTextField(models.TextField):
    """TextField that transparently encrypts values before storing in the database."""

    def from_db_value(self, value, expression, connection):
        return decrypt_value(value)

    def to_python(self, value):
        if value is None:
            return value
        return decrypt_value(value)

    def get_prep_value(self, value):
        prepared = super().get_prep_value(value)
        if prepared is None or prepared == '':
            return prepared
        return encrypt_value(prepared)
