import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AuthLoading() {
  return (
    <main className="grid min-h-[55vh] place-items-center bg-[#F5F7FA] px-5 text-smarttech-navy" aria-live="polite">
      Checking your session…
    </main>
  );
}

export function GuestOnly() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <AuthLoading />;
  if (user) return <Navigate to={user.role === "admin" ? "/admin" : "/account"} replace />;
  return <Outlet />;
}

export function RequireAuth() {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <AuthLoading />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

export function RequireAdmin() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <AuthLoading />;
  if (!user) return <Navigate to="/login" state={{ from: { pathname: "/admin" } }} replace />;
  if (user.role !== "admin") return <Navigate to="/account" replace />;
  return <Outlet />;
}
