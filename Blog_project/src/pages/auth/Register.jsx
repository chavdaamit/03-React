import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: {
      Name: "",
      Email: "",
      Password: "",
      Address: "",
      Phone: "",
      Profile_Pic: null,
    },
    validationSchema: Yup.object({
      Name: Yup.string().min(2).max(30).required("Name is required"),
      Email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
      Password: Yup.string().min(6).max(20).required("Password is required"),
      Address: Yup.string().min(5).max(100).required("Address is required"),
      Phone: Yup.string()
        .matches(/^[6-9][0-9]{9}$/, "Enter valid 10 digit mobile number")
        .required("Phone is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => {
          if (value !== null && value !== "") formData.append(key, value);
        });
        await register(formData);
        alert("Registration successful. Please login.");
        navigate("/login");
      } catch (error) {
        setServerError(error.response?.data?.message || "Registration failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const input = (name, label, type = "text") => (
    <div className="mb-3" key={name}>
      <label className="form-label">{label}</label>
      <input
        className={`form-control ${formik.touched[name] && formik.errors[name] ? "is-invalid" : ""}`}
        type={type}
        name={name}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched[name] && formik.errors[name] && (
        <div className="invalid-feedback">{formik.errors[name]}</div>
      )}
    </div>
  );

  return (
    <div className="form-card">
      <h2 className="mb-4">Create Account</h2>
      {serverError && <div className="alert alert-danger">{serverError}</div>}
      <form onSubmit={formik.handleSubmit}>
        {input("Name", "Full Name")}
        {input("Email", "Email", "email")}
        {input("Password", "Password", "password")}
        {input("Address", "Address")}
        {input("Phone", "Mobile Number", "tel")}
        <div className="mb-3">
          <label className="form-label">Profile Picture (optional)</label>
          <input
            className="form-control"
            type="file"
            accept="image/*"
            onChange={(e) =>
              formik.setFieldValue(
                "Profile_Pic",
                e.currentTarget.files?.[0] || null,
              )
            }
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Please wait..." : "Register"}
        </button>
      </form>
      <p className="mt-3 mb-0">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
