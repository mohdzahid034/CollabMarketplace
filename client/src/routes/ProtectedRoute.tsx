
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import type { UserRole } from "../types/auth";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({
  allowedRoles,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Checking your session...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "brand") {
      return <Navigate to="/brand/overview" replace />;
    }

    if (user.role === "influencer") {
      return <Navigate to="/creator/overview" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
