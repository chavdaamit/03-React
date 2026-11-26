import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../../services/AxiosInstance";

export default function UpdateUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      Name: "",
      Address: "",
      Phone: "",
      isVerified: false,
      Profile_Pic: null,
    },
    validationSchema: Yup.object({
      Name: Yup.string().min(2).max(30).required("Name is required"),
      Address: Yup.string().min(5).max(100).required("Address is required"),
      Phone: Yup.string()
        .matches(/^[6-9]\\d{9}$/, "Enter valid 10 digit mobile number")
        .required("Phone is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        const data = new FormData();
        data.append("Name", values.Name);
        data.append("Address", values.Address);
        data.append("Phone", values.Phone);
        data.append("isVerified", String(values.isVerified));
        if (values.Profile_Pic) data.append("Profile_Pic", values.Profile_Pic);
        await AxiosInstance.patch(`/admin/update/${id}`, data);
        navigate("/admin/users");
      } catch (err) {
        setError(err.response?.data?.message || "User update failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    AxiosInstance.get("/user/allUser")
      .then((response) => {
        const selectedUser = (response.data.user || []).find(
          (item) => item._id === id,
        );
        if (!selectedUser) throw new Error("User not found");
        formik.setValues({
          Name: selectedUser.Name || "",
          Address: selectedUser.Address || "",
          Phone: String(selectedUser.Phone || ""),
          isVerified: Boolean(selectedUser.isVerified),
          Profile_Pic: null,
        });
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading user...</p>;

  return (
    <div className="form-card">
      <h2 className="mb-4">Update User</h2>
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
        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="isVerified"
            checked={formik.values.isVerified}
            onChange={(e) =>
              formik.setFieldValue("isVerified", e.target.checked)
            }
          />
          <label className="form-check-label" htmlFor="isVerified">
            Verified user
          </label>
        </div>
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
        <button className="btn btn-primary" disabled={formik.isSubmitting}>
          Update User
        </button>
      </form>
    </div>
  );
}
