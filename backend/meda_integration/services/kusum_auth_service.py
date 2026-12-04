import logging
import requests
import jwt as pyjwt
from datetime import datetime, timedelta, timezone
from django.utils import timezone as django_timezone
from meda_integration.models import KusumSession

logger = logging.getLogger(__name__)

KUSUM_LOGIN_URL = "https://kusum.mahaurja.com/cm_dashboard_api/login"

class KusumAuthService:
    @staticmethod
    def decode_jwt_expiration(token_str):
        """
        Extracts expiration timestamp from JWT token payload without signature verification.
        Fallback to 12 hours if token is not standard JWT or has no exp claim.
        """
        if not token_str:
            return django_timezone.now() + timedelta(hours=12)
            
        try:
            payload = pyjwt.decode(token_str, options={"verify_signature": False})
            exp = payload.get("exp")
            if exp:
                return datetime.fromtimestamp(exp, tz=timezone.utc)
        except Exception:
            pass
        
        return django_timezone.now() + timedelta(hours=12)

    @classmethod
    def _perform_login_api_call(cls, username, password):
        """
        Executes HTTP POST request to KUSUM Login API.
        """
        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        
        # Provide username and userId to support either key expected by the endpoint
        body = {
            "username": username.strip(),
            "userId": username.strip(),
            "password": password.strip()
        }

        logger.info(f"Calling KUSUM Login API for username: {username}")
        
        try:
            response = requests.post(KUSUM_LOGIN_URL, headers=headers, json=body, timeout=30)
            
            logger.info(f"KUSUM Login Response Status: {response.status_code}")
            
            if response.status_code != 200:
                error_text = response.text
                logger.error(f"KUSUM Login API failed with status {response.status_code}")
                raise ValueError(f"KUSUM Login Failed (Status {response.status_code}): {error_text[:200]}")

            resp_json = response.json() if response.text else {}
            logger.info(f"KUSUM Login Response status payload: {resp_json.get('status') if isinstance(resp_json, dict) else 'non-dict'}")

            # Check if API returned an error payload
            if isinstance(resp_json, dict):
                if resp_json.get("status", "").lower() in ("error", "failed"):
                    msg = resp_json.get("message") or resp_json.get("msg") or "Invalid credentials"
                    raise ValueError(f"KUSUM Authentication Error: {msg}")

            # Extract token from response
            token = None
            if isinstance(resp_json, dict):
                token = (
                    resp_json.get("token") or 
                    resp_json.get("jwtToken") or 
                    resp_json.get("access_token") or 
                    resp_json.get("accessToken") or
                    resp_json.get("jwt") or 
                    resp_json.get("key") or
                    resp_json.get("data")
                )
                if isinstance(token, dict):
                    token = token.get("token") or token.get("jwtToken") or token.get("accessToken") or token.get("value")
            elif isinstance(resp_json, str):
                token = resp_json

            if not token:
                # Raw text fallback
                token = response.text.strip().strip('"')

            if not token or len(token) < 5:
                raise ValueError("KUSUM Login succeeded but no valid token returned.")

            return str(token).strip()

        except requests.exceptions.RequestException as e:
            logger.error(f"Network error during KUSUM login: {e}")
            raise ValueError(f"Network error connecting to KUSUM: {str(e)}")
        except ValueError:
            raise
        except Exception as e:
            logger.error(f"Unexpected error during KUSUM login: {e}")
            raise ValueError(f"Unexpected error during KUSUM login: {str(e)}")

    @classmethod
    def connect_kusum(cls, username, password):
        """
        Authenticates with KUSUM API, stores Bearer token and credentials on Django server.
        """
        if not username or not password:
            raise ValueError("Username and Password are required.")

        token = cls._perform_login_api_call(username, password)
        token_expires_at = cls.decode_jwt_expiration(token)
        now = django_timezone.now()

        session, created = KusumSession.objects.get_or_create(
            id=1,
            defaults={
                'username': username,
                'password': password,
                'bearer_token': token,
                'token_expires_at': token_expires_at,
                'is_connected': True,
                'last_login_at': now,
            }
        )

        if not created:
            session.username = username
            session.password = password
            session.bearer_token = token
            session.token_expires_at = token_expires_at
            session.is_connected = True
            session.last_login_at = now
            session.save()

        logger.info(f"Successfully established KUSUM Session for user {username}")
        return session

    @classmethod
    def disconnect_kusum(cls):
        """
        Disconnects active KUSUM session and clears stored credentials and Bearer token.
        """
        session = KusumSession.objects.filter(id=1).first()
        if session:
            session.is_connected = False
            session.username = ""
            session.password = ""
            session.bearer_token = ""
            session.token_expires_at = None
            session.save()
            logger.info("KUSUM Session disconnected and credentials removed.")
        return True

    @classmethod
    def get_valid_token(cls):
        """
        Retrieves valid Bearer token. Auto-renews via stored credentials if expired.
        """
        session = KusumSession.objects.filter(id=1).first()
        if not session or not session.is_connected or not session.username or not session.password:
            raise PermissionError("No active KUSUM session. Please connect with your username and password first.")

        now = django_timezone.now()
        is_expired = False
        if not session.bearer_token:
            is_expired = True
        elif session.token_expires_at and session.token_expires_at <= now:
            is_expired = True

        if is_expired:
            logger.info("KUSUM Bearer token expired or missing. Auto-reauthenticating...")
            session = cls.connect_kusum(session.username, session.password)

        return session.bearer_token

    @classmethod
    def get_session_status(cls):
        """
        Returns status dictionary for frontend consumption. Never reveals password.
        """
        session = KusumSession.objects.filter(id=1).first()
        if not session or not session.is_connected:
            return {
                "is_connected": False,
                "username": session.username if session else "",
                "last_login_time": session.last_login_at if session else None,
                "token_status": "Disconnected",
                "token_expiry": None
            }

        now = django_timezone.now()
        is_expired = bool(session.token_expires_at and session.token_expires_at <= now)
        token_status = "Expired" if is_expired else "Valid"

        return {
            "is_connected": session.is_connected,
            "username": session.username,
            "last_login_time": session.last_login_at,
            "token_status": token_status,
            "token_expiry": session.token_expires_at
        }
