import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, logoutAll } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Logout failed");
    }
  };

  const handleLogoutAll = async () => {
    if (!window.confirm("Logout from all devices?")) return;
    try {
      await logoutAll();
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Logout from all devices failed");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          BlogSystem
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="navbar-nav me-auto">
            {user && (
              <NavLink className="nav-link" to="/user/dashboard">
                Dashboard
              </NavLink>
            )}
            {user && (
              <NavLink className="nav-link" to="/blog/all">
                All Blogs
              </NavLink>
            )}
            {user && (
              <NavLink className="nav-link" to="/blog/add">
                Add Blog
              </NavLink>
            )}
            {user && (
              <NavLink className="nav-link" to="/user/profile">
                Profile
              </NavLink>
            )}
            {user?.Role === "admin" && (
              <NavLink className="nav-link" to="/admin/dashboard">
                Admin
              </NavLink>
            )}
            {user?.Role === "admin" && (
              <NavLink className="nav-link" to="/admin/users">
                All Users
              </NavLink>
            )}
          </div>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            {user ? (
              <>
                <span className="text-white small">
                  {user.Name} ({user.Role})
                </span>
                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={handleLogoutAll}
                >
                  Logout all
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light btn-sm" to="/login">
                  Login
                </Link>
                <Link className="btn btn-primary btn-sm" to="/register">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
