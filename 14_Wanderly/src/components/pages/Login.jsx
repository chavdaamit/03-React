// import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [input, setInput] = useState({
//     email: "",
//     password: "",
//   });

//   const [isSignup, setIsSignup] = useState(false);
//   const [error, setError] = useState("");

//   const { login, signup, googleLogin } = useAuth();

//   const navigate = useNavigate();

//   const handleChange = (field, e) => {
//     setInput((prev) => {
//       return {
//         ...prev,
//         [field]: e.target.value,
//       };
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");

//     try {
//       if (isSignup) {
//         await signup(input.email, input.password);
//       } else {
//         await login(input.email, input.password);
//       }

//       navigate("/");
//     } catch (err) {
//       setError(err.message);
//     }

//     setInput({
//       email: "",
//       password: "",
//     });
//   };

//   const handleGoogle = async () => {
//     setError("");

//     try {
//       await googleLogin();
//       navigate("/");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div
//       className="container d-flex justify-content-center align-items-center"
//       style={{ minHeight: "80vh" }}
//     >
//       <div className="card p-4 shadow rounded-4" style={{ width: "400px" }}>
//         <h3 className="text-center mb-3">
//           {isSignup ? "Create Account" : "Login to Wanderly"}
//         </h3>

//         {error && <div className="alert alert-danger">{error}</div>}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Email</label>

//             <input
//               type="email"
//               className="form-control"
//               required
//               value={input.email}
//               onChange={(e) => handleChange("email", e)}
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>

//             <input
//               type="password"
//               className="form-control"
//               required
//               value={input.password}
//               onChange={(e) => handleChange("password", e)}
//             />
//           </div>

//           <button type="submit" className="btn btn-success w-100 mb-2">
//             {isSignup ? "Sign Up" : "Login"}
//           </button>
//         </form>

//         <button
//           className="btn btn-outline-dark w-100 mb-3"
//           onClick={handleGoogle}
//         >
//           Continue with Google
//         </button>

//         <p
//           className="text-center text-primary"
//           style={{ cursor: "pointer" }}
//           onClick={() => setIsSignup(!isSignup)}
//         >
//           {isSignup
//             ? "Already have an account? Login"
//             : "New user? Create an account"}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  // const [isSignup, setIsSignup] = useState(false);

  const [isSignup, setIsSignup] = useState(false);

  const handelchange = (field, e) => {
    setInput((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(input);
  };

  return (
    <>
      <h1>{isSignup ? "create Account" : "Login page"}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter email"
          value={input.email}
          onChange={(e) => handelchange("email", e)}
        />
        <br />
        <br />

        <input
          type="password"
          placeholder="enter password"
          value={input.password}
          onChange={(e) => handelchange("password", e)}
        />

        <br />
        <br />
        <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
      </form>

      <p onClick={() => setIsSignup(!isSignup)} style={{ cursor: "pointer" }}>
        {isSignup
          ? "Already have an account? Login"
          : "New user? Create an account"}
      </p>
    </>
  );
};

export default Login;
