import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import UserDashboard from "../pages/user/UserDashboard";
import Profile from "../pages/user/Profile";
import AddBlog from "../pages/blog/AddBlog";
import AllBlog from "../pages/blog/AllBlog";
import UpdateBlog from "../pages/blog/UpdateBlog";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AllUser from "../pages/admin/AllUser";
import UpdateUser from "../pages/admin/UpdateUser";
import { useAuth } from "../context/AuthContext";

function AdminOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="text-center py-5">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return user.Role === "admin" ? (
    children
  ) : (
    <Navigate to="/user/dashboard" replace />
  );
}

export default function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/blog/all" replace />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/profile" element={<Profile />} />
        <Route path="/blog/all" element={<AllBlog />} />
        <Route path="/blog/add" element={<AddBlog />} />
        <Route path="/blog/update/:id" element={<UpdateBlog />} />
      </Route>

      <Route
        path="/admin/dashboard"
        element={
          <AdminOnly>
            <AdminDashboard />
          </AdminOnly>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminOnly>
            <AllUser />
          </AdminOnly>
        }
      />
      <Route
        path="/admin/users/update/:id"
        element={
          <AdminOnly>
            <UpdateUser />
          </AdminOnly>
        }
      />

      <Route
        path="*"
        element={
          <div className="text-center py-5">
            <h2>404 - Page Not Found</h2>
          </div>
        }
      />
    </Routes>
  );
}
