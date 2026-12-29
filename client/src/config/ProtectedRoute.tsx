
import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { AuthContext } from "@/context/authContext";

function ProtectedRoute() {
  const auth = useContext(AuthContext);
  const location = useLocation();

  if (!auth) {
    throw new Error("ProtectedRoute must be used inside AuthProvider");
  }

  if (auth.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f7f2]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;