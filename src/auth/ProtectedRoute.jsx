import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ display: "grid", placeItems: "center", height: "100vh", fontFamily: "Vazirmatn" }}>
        در حال بارگذاری...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/welcome" state={{ from: location }} replace />;
  }

  return children;
}

export function RoleGuard({ capability, children, fallback }) {
  const { can } = useAuth();

  if (!can(capability)) {
    return fallback || (
      <div className="empty-state card" style={{ margin: 40, textAlign: "center", fontSize: 13 }}>
         شما مجاز به مشاهده این بخش نیستید.
      </div>
    );
  }

  return children;
}
