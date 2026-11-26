import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AxiosInstance from "../../services/AxiosInstance";
import { useAuth } from "../../context/AuthContext";

export default function AllBlog() {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  // Fetch All Blogs
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await AxiosInstance.get("/blog/allBlog");

      setBlogs(response.data.blogs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Delete Blog
  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?",
    );

    if (!confirmDelete) return;

    try {
      await AxiosInstance.delete(`/blog/delete/${id}`);

      setBlogs((oldBlogs) => oldBlogs.filter((blog) => blog._id !== id));

      alert("Blog deleted successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Loading blogs...</p>;
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>All Blogs</h2>

        <Link to="/blog/add" className="btn btn-primary">
          Add Blog
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {blogs.map((blog) => (
          <div className="col-md-6 col-lg-4" key={blog._id}>
            <div className="card h-100 shadow-sm">
              {blog.BlogImg && (
                <img
                  src={blog.BlogImg}
                  className="card-img-top blog-image"
                  alt={blog.BlogTitle}
                />
              )}

              <div className="card-body d-flex flex-column">
                <span className="badge text-bg-info align-self-start">
                  {blog.Category}
                </span>

                <h5 className="mt-2">{blog.BlogTitle}</h5>

                <p className="blog-content">{blog.Content}</p>

                <small className="text-muted mt-auto mb-3">
                  Author: {blog.Author?.Name || "Unknown"}
                </small>

                {user && (
                  <div className="d-flex gap-2 mt-2">
                    <Link
                      className="btn btn-outline-primary btn-sm"
                      to={`/blog/update/${blog._id}`}
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteBlog(blog._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {blogs.length === 0 && !error && (
        <p className="text-muted">No blogs found.</p>
      )}
    </>
  );
}
