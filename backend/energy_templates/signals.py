from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from config.cache_utils import safe_cache_delete_many
from .models import (
    Bagasse,
    Biomass,
    GovtSolarization,
    MSKVY,
    MSW,
    SHP,
    SolarGrid,
    SolarKusum,
    Wind,
)

MODEL_TO_CACHE_KEYS = {
    Biomass: ['energy_analytics:biomass'],
    Bagasse: ['energy_analytics:bagasse'],
    MSW: ['energy_analytics:msw'],
    SHP: ['energy_analytics:shp'],
    GovtSolarization: ['energy_analytics:govt_solarization', 'energy_analytics:government_building_solarization'],
    SolarGrid: ['energy_analytics:solar_grid'],
    SolarKusum: ['energy_analytics:solar_kusum'],
    Wind: ['energy_analytics:wind'],
    MSKVY: ['energy_analytics:mskvy'],
}

ENERGY_MODELS = tuple(MODEL_TO_CACHE_KEYS.keys())


def invalidate_energy_analytics_cache(model_cls=None):
    """Invalidate cached analytics for a specific model or all energy models."""
    if model_cls is not None and model_cls in MODEL_TO_CACHE_KEYS:
        safe_cache_delete_many(MODEL_TO_CACHE_KEYS[model_cls])
        return
    all_keys = [k for keys in MODEL_TO_CACHE_KEYS.values() for k in keys]
    safe_cache_delete_many(all_keys)


@receiver(post_save)
def _invalidate_on_save(sender, **kwargs):
    if sender in MODEL_TO_CACHE_KEYS:
        invalidate_energy_analytics_cache(sender)


@receiver(post_delete)
def _invalidate_on_delete(sender, **kwargs):
    if sender in MODEL_TO_CACHE_KEYS:
        invalidate_energy_analytics_cache(sender)
