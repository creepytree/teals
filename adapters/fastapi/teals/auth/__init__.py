"""Optional static single-user login shared by teals apps."""

from teals.auth.manager import AuthManager
from teals.auth.middleware import AuthMiddleware
from teals.auth.routes import build_auth_router
from teals.auth.sessions import SessionStore

__all__ = ["AuthManager", "AuthMiddleware", "SessionStore", "build_auth_router"]
