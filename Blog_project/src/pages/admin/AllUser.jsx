import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AxiosInstance from "../../services/AxiosInstance";

export default function AllUser() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await AxiosInstance.get("/user/allUser");
      setUsers(response.data.user || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await AxiosInstance.delete(`/admin/delete/${id}`);
      setUsers((oldUsers) => oldUsers.filter((item) => item._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.message || "Delete user failed. Check admin route.",
      );
    }
  };

  return (
    <>
      <h2 className="mb-4">All Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Verified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item) => (
              <tr key={item._id}>
                <td>{item.Name}</td>
                <td>{item.Email}</td>
                <td>{item.Phone}</td>
                <td>{item.Role}</td>
                <td>{item.isVerified ? "Yes" : "No"}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Link
                      className="btn btn-sm btn-outline-primary"
                      to={`/admin/users/update/${item._id}`}
                    >
                      Edit
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteUser(item._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && !error && <p>No users found.</p>}
    </>
  );
}
