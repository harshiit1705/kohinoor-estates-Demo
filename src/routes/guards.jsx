import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppStore } from "../store/AppStore";

/**
 * Gates any nested route behind having an account at all (admin or
 * customer). First-time / signed-out visitors land on /register (not
 * /login) per the site's current requirement — Register is the front
 * door, Login is the secondary path for returning users. Remove this
 * wrapper in App.jsx if the site ever goes back to open browsing.
 */
export function RequireAuth() {
  const { isAuthenticated } = useAppStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/register" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

/**
 * Keeps a logged-in visitor from seeing /login or /register again —
 * sends them straight to the right home base for their role instead.
 */
export function GuestOnly({ children }) {
  const { isAuthenticated, isAdmin } = useAppStore();

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? "/admin" : "/"} replace />;
  }

  return children;
}

/**
 * Gates admin-only routes. Requires both an account and the "admin"
 * role — a signed-in customer is bounced to the homepage, not to
 * register/login.
 */
export function RequireAdmin() {
  const { isAuthenticated, isAdmin } = useAppStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/register" replace state={{ from: location.pathname }} />;
  }
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
