import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: { Email: "", Password: "" },
    validationSchema: Yup.object({
      Email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
      Password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const data = await login(values);
        navigate(
          data.user?.Role === "admin" ? "/admin/dashboard" : "/user/dashboard",
        );
      } catch (error) {
        setServerError(error.response?.data?.message || "Login failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="form-card">
      <h2 className="mb-4">Login</h2>
      {serverError && <div className="alert alert-danger">{serverError}</div>}
      <form onSubmit={formik.handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            name="Email"
            value={formik.values.Email}
            onChange={formik.handleChange}
          />
          {formik.touched.Email && formik.errors.Email && (
            <small className="text-danger">{formik.errors.Email}</small>
          )}
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            name="Password"
            value={formik.values.Password}
            onChange={formik.handleChange}
          />
          {formik.touched.Password && formik.errors.Password && (
            <small className="text-danger">{formik.errors.Password}</small>
          )}
        </div>
        <button
          className="btn btn-primary w-100"
          disabled={formik.isSubmitting}
        >
          Login
        </button>
      </form>
      <p className="mt-3 mb-0">
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
