import React, { useState } from "react";
import { firebaseAuth, googleAuthProvider } from "../config/firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

const Auth = () => {
  const [input, setinput] = useState({
    Email: "",
    Password: "",
  });

  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState("");
  const [error, setError] = useState("");

  const handelChange = (field, e) => {
    setinput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handelSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      let result;

      if (isLogin) {
        result = await signInWithEmailAndPassword(
          firebaseAuth,
          input.Email,
          input.Password,
        );
      } else {
        result = await createUserWithEmailAndPassword(
          firebaseAuth,
          input.Email,
          input.Password,
        );
      }

      console.log(result);
      setUsers(result.user.email);
    } catch (error) {
      console.log(error.code);
    }
  };

  const handelGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(firebaseAuth, googleAuthProvider);

      console.log(result);
      setUsers(result.user.email);
      setError("");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="container-fluid min-vh-100 bg-light d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="card-body">
          <h2 className="text-center fw-bold mb-2">
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h2>

          <p className="text-center text-secondary mb-4">
            {isLogin ? "Login to your account" : "Create your new account"}
          </p>

          <form onSubmit={handelSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>

              <input
                type="email"
                className="form-control form-control-lg"
                value={input.Email}
                onChange={(e) => handelChange("Email", e)}
                placeholder="Enter your Email"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>

              <input
                type="password"
                className="form-control form-control-lg"
                value={input.Password}
                onChange={(e) => handelChange("Password", e)}
                placeholder="Enter your Password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <div className="text-center my-3 text-secondary">OR</div>

          <button
            type="button"
            onClick={handelGoogleLogin}
            className="btn btn-outline-dark btn-lg w-100"
          >
            Login With Google
          </button>

          <div className="text-center mt-4">
            <span className="text-secondary">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>

            <button
              type="button"
              className="btn btn-link text-decoration-none fw-semibold"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </div>

          {error && <div className="alert alert-danger mt-3">{error}</div>}

          {users && (
            <div className="alert alert-success mt-3 text-center">
              Welcome, {users}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
