import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import AxiosInstance from "../../services/AxiosInstance";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [error, setError] = useState("");
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      Name: user?.Name || "",
      Address: user?.Address || "",
      Phone: String(user?.Phone || ""),
      Profile_Pic: null,
    },
    validationSchema: Yup.object({
      Name: Yup.string().min(2).max(30).required("Name is required"),
      Address: Yup.string().min(5).max(100).required("Address is required"),
      Phone: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter valid 10 digit mobile number")
        .required("Phone is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        const data = new FormData();
        ["Name", "Address", "Phone"].forEach((key) =>
          data.append(key, values[key]),
        );
        if (values.Profile_Pic) data.append("Profile_Pic", values.Profile_Pic);
        const response = await AxiosInstance.patch("/user/update", data);
        setUser(response.data.user);
        alert("Profile updated successfully");
      } catch (err) {
        setError(err.response?.data?.message || "Profile update failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="form-card">
      <h2>My Profile</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={formik.handleSubmit}>
        {["Name", "Address", "Phone"].map((key) => (
          <div className="mb-3" key={key}>
            <label className="form-label">{key}</label>
            <input
              className="form-control"
              name={key}
              value={formik.values[key]}
              onChange={formik.handleChange}
            />
            {formik.errors[key] && (
              <small className="text-danger">{formik.errors[key]}</small>
            )}
          </div>
        ))}
        <div className="mb-3">
          <label className="form-label">Change Profile Picture</label>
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
          className="btn btn-primary"
          disabled={formik.isSubmitting}
        >
          Update Profile
        </button>
      </form>
    </div>
  );
}
