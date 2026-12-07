import logging
from django.core.cache import cache

logger = logging.getLogger(__name__)


def safe_cache_get(key, default=None):
    """Fetch a value from Django cache without crashing if Redis is unreachable."""
    try:
        val = cache.get(key)
        return default if val is None else val
    except Exception as exc:
        logger.debug('Cache get failed for %s: %s', key, exc)
        return default


def safe_cache_set(key, value, timeout=300):
    """Store a value in Django cache safely with graceful fallback."""
    try:
        cache.set(key, value, timeout=timeout)
    except Exception as exc:
        logger.debug('Cache set failed for %s: %s', key, exc)


def safe_cache_delete(key):
    """Delete a cache key safely."""
    try:
        cache.delete(key)
    except Exception as exc:
        logger.debug('Cache delete failed for %s: %s', key, exc)


def safe_cache_delete_many(keys):
    """Delete multiple cache keys safely."""
    try:
        cache.delete_many(list(keys))
    except Exception as exc:
        logger.debug('Cache delete_many failed: %s', exc)
