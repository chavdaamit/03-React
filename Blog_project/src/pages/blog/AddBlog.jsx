import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import AxiosInstance from "../../services/AxiosInstance";

export default function AddBlog() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const formik = useFormik({
    initialValues: {
      BlogTitle: "",
      Content: "",
      Category: "Technology",
      BlogImg: null,
    },
    validationSchema: Yup.object({
      BlogTitle: Yup.string().min(3).max(100).required("Title is required"),
      Content: Yup.string()
        .min(20, "At least 20 characters")
        .required("Content is required"),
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
        await AxiosInstance.post("/blog/add", data);
        navigate("/blog/all");
      } catch (err) {
        setError(err.response?.data?.message || "Could not add blog");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="form-card wide-card">
      <h2 className="mb-4">Add Blog</h2>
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
          {formik.errors.BlogTitle && (
            <small className="text-danger">{formik.errors.BlogTitle}</small>
          )}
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
          {formik.errors.Content && (
            <small className="text-danger">{formik.errors.Content}</small>
          )}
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
          <label className="form-label">Blog Image</label>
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
          Publish Blog
        </button>
      </form>
    </div>
  );
}
