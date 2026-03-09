import { Navigate } from "react-router-dom";

function ProtectedRoute({ role, allowedRole, children }) {

  if (!role) {
    return <Navigate to="/login" />;
  }

  if (role !== allowedRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}

export default ProtectedRoute;