import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();
  return (
    <>
      <h2>Welcome, {user?.Name}</h2>
      <p className="text-muted">Role: {user?.Role}</p>
      <div className="row g-3 mt-2">
        <div className="col-md-4">
          <div className="dashboard-card">
            <h5>Read Blogs</h5>
            <p>Explore published blog posts.</p>
            <Link to="/blog/all" className="btn btn-primary">
              View Blogs
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card">
            <h5>Create Blog</h5>
            <p>Share a new post.</p>
            <Link to="/blog/add" className="btn btn-primary">
              Add Blog
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="dashboard-card">
            <h5>My Profile</h5>
            <p>Update your details.</p>
            <Link to="/user/profile" className="btn btn-primary">
              Profile
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
