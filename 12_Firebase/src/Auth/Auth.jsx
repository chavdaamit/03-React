import React, { useState } from "react";

const Auth = () => {
  const [input, setinput] = useState({
    Email: "",
    Password: "",
  });

  const [isLogin, setIsLogin] = useState(true);

  const handelChange = (field, e) => {
    setinput((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handelSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("Login Data", input);
    } else {
      console.log("Sign Up Data", input);
    }

    console.log(input);
    setinput({ Email: "", Password: "" });
  };

  return (
    <>
      <form onSubmit={handelSubmit}>
        <h3>{isLogin ? "Login" : "Sign Up"}</h3>

        <input
          type="text"
          value={input.Email}
          onChange={(e) => handelChange("Email", e)}
          placeholder="Enter Email"
        />
        <br />
        <br />
        <input
          type="number"
          value={input.Password}
          onChange={(e) => handelChange("Password", e)}
          placeholder="Enter Password"
        />
        <br />
        <br />
        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
        <br />
        <br />
        <button type="button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New User? Sign Up" : "Already User? Login"}
        </button>
      </form>
    </>
  );
};

export default Auth;
