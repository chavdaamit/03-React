import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../../services/AxiosInstance";

export default function UpdateBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      BlogTitle: "",
      Content: "",
      Category: "Technology",
      BlogImg: null,
    },
    validationSchema: Yup.object({
      BlogTitle: Yup.string().min(3).max(100).required(),
      Content: Yup.string().min(20).required(),
      Category: Yup.string()
        .oneOf(["Technology", "Sports", "Politics"])
        .required(),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        const data = new FormData();
        data.append("BlogTitle", values.BlogTitle);
        data.append("Content", values.Content);
        data.append("Category", values.Category);
        if (values.BlogImg) data.append("BlogImg", values.BlogImg);
        await AxiosInstance.patch(`/blog/update/${id}`, data);
        navigate("/blog/all");
      } catch (err) {
        setError(err.response?.data?.message || "Blog update failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    AxiosInstance.get("/blog/allBlog")
      .then((response) => {
        const blog = (response.data.blogs || []).find(
          (item) => item._id === id,
        );
        if (!blog) throw new Error("Blog not found");
        formik.setValues({
          BlogTitle: blog.BlogTitle,
          Content: blog.Content,
          Category: blog.Category,
          BlogImg: null,
        });
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading blog...</p>;

  return (
    <div className="form-card wide-card">
      <h2 className="mb-4">Update Blog</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Blog Title</label>
          <input
            className="form-control"
            name="BlogTitle"
            value={formik.values.BlogTitle}
            onChange={formik.handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea
            className="form-control"
            rows="7"
            name="Content"
            value={formik.values.Content}
            onChange={formik.handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            name="Category"
            value={formik.values.Category}
            onChange={formik.handleChange}
          >
            <option>Technology</option>
            <option>Sports</option>
            <option>Politics</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Replace Image (optional)</label>
          <input
            className="form-control"
            type="file"
            accept="image/*"
            onChange={(e) =>
              formik.setFieldValue(
                "BlogImg",
                e.currentTarget.files?.[0] || null,
              )
            }
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={formik.isSubmitting}
        >
          Update Blog
        </button>
      </form>
    </div>
  );
}
