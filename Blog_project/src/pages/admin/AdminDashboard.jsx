import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <>
      <h2>Admin Dashboard</h2>
      <p className="text-muted">Manage users and blog content.</p>
      <div className="dashboard-card mt-3">
        <h5>User Management</h5>
        <p>
          View users, update their details and verification status, or delete
          accounts.
        </p>
        <Link to="/admin/users" className="btn btn-primary">
          Manage Users
        </Link>
      </div>
    </>
  );
}
