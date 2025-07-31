import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("adminToken");
  const location = useLocation();

  if (!token) {
    // Redirect to login page and preserve attempted URL in state
    return (
      <Navigate
        to="/login-admin-to-dashboard"
        replace
        state={{ from: location }}
      />
    );
  }

  // If token exists, render the protected component(s)
  return children;
}
