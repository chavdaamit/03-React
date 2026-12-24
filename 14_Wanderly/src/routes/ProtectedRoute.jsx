import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  const location = useLocation();

  console.log("pro user", user);

  if (loading) {
    return (
      <h1 className="text-center fst-italic text-primary m-auto min-vh-100">
        Checking Authentication....
      </h1>
    );
  }

  if (user === null) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
