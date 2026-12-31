"""Shared defaults, validation, and normalization for portal static display values."""

from copy import deepcopy
import hmac
from decouple import config

PORTAL_CONFIG_CACHE_KEY = 'energy_portal_static_config'
PORTAL_CONFIG_PASSWORD = config('PORTAL_CONFIG_PASSWORD', default='Oldschool')


def verify_portal_config_password(candidate):
    """Verify the Settings Dashboard & Login Values tab password in constant time."""
    if not isinstance(candidate, str) or not candidate:
        return False
    return hmac.compare_digest(candidate, PORTAL_CONFIG_PASSWORD)

DEFAULT_PORTAL_STATIC_CONFIG = {
    'summary_and_grid': {
        'large_hydro_mw': 3061.0,
        'amrut_mw': 15.81,
        'lift_irrigation_mw': 0.0,
        'textile_scheme_mw': 0.0,
        'msw_fallback_mw': 59.79,
    },
    'rooftop': {
        'msedcl_mw': 7618.03,
        'adani_mw': 757.77,
        'tata_mw': 372.88,
        'best_mw': 232.72,
    },
    'offgrid': {
        'meda_kusum_b_3hp': 149461,
        'meda_kusum_b_5hp': 88989,
        'meda_kusum_b_7_5hp': 26633,
        'msedcl_kusum_b_3hp': 122376,
        'msedcl_kusum_b_5hp': 80671,
        'msedcl_kusum_b_7_5hp': 22644,
        'msedcl_mtskpy_3hp': 206530,
        'msedcl_mtskpy_5hp': 241732,
        'msedcl_mtskpy_7_5hp': 64041,
    },
    'login': {
        'total_capacity_mw': 33291.90,
        'solar_mw': 20477.42,
        'grid_connected_mw': 20477.82,
        'wind_mw': 6371.81,
        'bagasse_mw': 2732.80,
        'small_hydro_mw': 374.08,
        'biomass_mw': 215.00,
        'msw_mw': 59.79,
    },
}


def compute_login_total_capacity_mw(config):
    """Total Capacity on Login is the sum of the 7 displayed renewable sources."""
    login = config.get('login', {})
    large_hydro = config.get('summary_and_grid', {}).get('large_hydro_mw', 0)
    total = (
        float(login.get('solar_mw', 0))
        + float(login.get('wind_mw', 0))
        + float(login.get('bagasse_mw', 0))
        + float(login.get('small_hydro_mw', 0))
        + float(large_hydro)
        + float(login.get('biomass_mw', 0))
        + float(login.get('msw_mw', 0))
    )
    return round(total, 2)


def merge_portal_static_config(raw_data):
    """Merge stored or partial config data with defaults and enforce clean numeric types."""
    merged = deepcopy(DEFAULT_PORTAL_STATIC_CONFIG)
    if not isinstance(raw_data, dict):
        merged['login']['total_capacity_mw'] = compute_login_total_capacity_mw(merged)
        return merged

    for section, defaults in DEFAULT_PORTAL_STATIC_CONFIG.items():
        incoming_section = raw_data.get(section)
        if not isinstance(incoming_section, dict):
            continue
        is_int_section = section == 'offgrid'
        for field, default_val in defaults.items():
            if field not in incoming_section:
                continue
            val = incoming_section[field]
            try:
                num = int(round(float(val))) if is_int_section else round(float(val), 2)
            except (TypeError, ValueError):
                continue
            if num < 0:
                continue
            merged[section][field] = num

    merged['login']['total_capacity_mw'] = compute_login_total_capacity_mw(merged)
    return merged


def validate_portal_static_config(payload):
    """Validate incoming portal config payload and return (cleaned_data, errors)."""
    if not isinstance(payload, dict):
        return None, {'detail': 'Expected a JSON object with configuration sections.'}

    errors = {}
    cleaned = deepcopy(DEFAULT_PORTAL_STATIC_CONFIG)

    for section, defaults in DEFAULT_PORTAL_STATIC_CONFIG.items():
        if section not in payload:
            continue
        incoming_section = payload[section]
        if not isinstance(incoming_section, dict):
            errors[section] = 'Section must be an object.'
            continue
        is_int_section = section == 'offgrid'
        for field, default_val in defaults.items():
            if field not in incoming_section or (section == 'login' and field == 'total_capacity_mw'):
                continue
            raw_val = incoming_section[field]
            if raw_val in (None, ''):
                errors[f'{section}.{field}'] = 'Value is required and cannot be empty.'
                continue
            try:
                parsed = float(raw_val)
            except (TypeError, ValueError):
                errors[f'{section}.{field}'] = 'Must be a valid number.'
                continue
            if parsed < 0 or parsed != parsed:  # checks negative or NaN
                errors[f'{section}.{field}'] = 'Must be zero or greater.'
                continue
            cleaned[section][field] = int(round(parsed)) if is_int_section else round(parsed, 2)

    if errors:
        return None, errors
    cleaned['login']['total_capacity_mw'] = compute_login_total_capacity_mw(cleaned)
    return cleaned, None
