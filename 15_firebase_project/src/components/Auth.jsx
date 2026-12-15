import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { firebaseAuth } from "../Config/Firebase";
import React, { useState } from "react";

const Auth = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const handelChange = (field, e) => {
    setInput((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        firebaseAuth,
        input.email,
        input.password,
      );

      console.log("Login Successfully");
      console.log(userCredential.user);
    } catch (error) {
      console.log("Error Code:", error.code);
      console.log("Error Message:", error.message);
    }
  };

  const handelSignup = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        firebaseAuth,
        input.email,
        input.password,
      );

      console.log("Signup Successfully");
      console.log(userCredential.user);
    } catch (error) {
      console.log("Signup Error:", error.code);
      console.log(error.message);
    }
  };

  return (
    <>
      <h1>Login Page</h1>

      <form onSubmit={handelSubmit}>
        <input
          type="email"
          placeholder="enter email"
          value={input.email}
          onChange={(e) => handelChange("email", e)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="enter password"
          value={input.password}
          onChange={(e) => handelChange("password", e)}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
        <br />
        <br />
        <button type="button" onClick={handelSignup}>
          Signup
        </button>
      </form>
    </>
  );
};

export default Auth;
