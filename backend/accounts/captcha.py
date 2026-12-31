import base64
import hmac
import secrets
from django.core.signing import BadSignature, SignatureExpired, TimestampSigner
from config.cache_utils import safe_cache_get, safe_cache_set

CAPTCHA_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
CAPTCHA_LENGTH = 6
CAPTCHA_MAX_AGE_SECONDS = 300
_CAPTCHA_SALT = 'meda-login-captcha'

_CHAR_COLORS = ('#0f172a', '#1e3a8a', '#065f46', '#334155', '#7c2d12', '#312e81')
_LINE_COLORS = ('#94a3b8', '#64748b', '#cbd5e1', '#10b981')


def _signer():
    return TimestampSigner(salt=_CAPTCHA_SALT)


def generate_captcha_challenge():
    """Generate a signed alphanumeric CAPTCHA challenge and SVG data URI."""
    code = ''.join(secrets.choice(CAPTCHA_ALPHABET) for _ in range(CAPTCHA_LENGTH))
    nonce = secrets.token_urlsafe(12)
    captcha_id = _signer().sign(f'{nonce}:{code}')
    image_data_uri = _build_svg_data_uri(code)
    return {
        'captcha_id': captcha_id,
        'image': image_data_uri,
        'expires_in': CAPTCHA_MAX_AGE_SECONDS,
    }


def _build_svg_data_uri(code):
    width, height = 180, 48
    lines = []
    for _ in range(4):
        x1 = secrets.randbelow(30)
        y1 = 6 + secrets.randbelow(height - 12)
        x2 = width - secrets.randbelow(30)
        y2 = 6 + secrets.randbelow(height - 12)
        cx = 40 + secrets.randbelow(width - 80)
        cy = 4 + secrets.randbelow(height - 8)
        stroke = secrets.choice(_LINE_COLORS)
        lines.append(
            f'<path d="M {x1} {y1} Q {cx} {cy} {x2} {y2}" '
            f'fill="none" stroke="{stroke}" stroke-width="1.3" opacity="0.55" />'
        )

    dots = []
    for _ in range(18):
        dx = 6 + secrets.randbelow(width - 12)
        dy = 6 + secrets.randbelow(height - 12)
        r = 1 + secrets.randbelow(2)
        fill = secrets.choice(_LINE_COLORS)
        dots.append(f'<circle cx="{dx}" cy="{dy}" r="{r}" fill="{fill}" opacity="0.45" />')

    chars = []
    step = (width - 28) / len(code)
    for idx, ch in enumerate(code):
        x = int(16 + idx * step + secrets.randbelow(5) - 2)
        y = int(31 + secrets.randbelow(7) - 3)
        angle = secrets.randbelow(29) - 14
        size = 21 + secrets.randbelow(5)
        color = secrets.choice(_CHAR_COLORS)
        chars.append(
            f'<text x="{x}" y="{y}" font-family="Plus Jakarta Sans, Arial, sans-serif" '
            f'font-size="{size}" font-weight="800" fill="{color}" '
            f'transform="rotate({angle} {x} {y - 8})">{ch}</text>'
        )

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">'
        f'<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">'
        f'<stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#e2e8f0"/>'
        f'</linearGradient></defs>'
        f'<rect width="{width}" height="{height}" rx="10" fill="url(#cg)" />'
        f'{"".join(lines)}{"".join(dots)}{"".join(chars)}'
        f'</svg>'
    )
    b64 = base64.b64encode(svg.encode('utf-8')).decode('ascii')
    return f'data:image/svg+xml;base64,{b64}'


def verify_captcha_response(captcha_id, user_code):
    """Validate signed CAPTCHA token, enforce single-use, and check alphanumeric answer."""
    if not captcha_id or not user_code or not str(user_code).strip():
        return False, 'Please enter the CAPTCHA code.'

    try:
        unsigned = _signer().unsign(captcha_id, max_age=CAPTCHA_MAX_AGE_SECONDS)
    except SignatureExpired:
        return False, 'CAPTCHA has expired. Please refresh and try again.'
    except BadSignature:
        return False, 'Invalid CAPTCHA session. Please refresh and try again.'

    if ':' not in unsigned:
        return False, 'Invalid CAPTCHA session. Please refresh and try again.'

    nonce, expected_code = unsigned.split(':', 1)
    used_key = f'login_captcha_used:{nonce}'
    if safe_cache_get(used_key):
        return False, 'CAPTCHA has already been used. Please refresh and try again.'

    safe_cache_set(used_key, True, timeout=CAPTCHA_MAX_AGE_SECONDS + 30)

    normalized_input = str(user_code).strip().upper()
    if not hmac.compare_digest(normalized_input, expected_code):
        return False, 'Incorrect CAPTCHA code. Please try again.'

    return True, None
