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
import { auth, googleProvider } from "../../firebase/firebase";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";

const Login = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const [isSignup, setIsSignup] = useState(false);
  const [user, setUser] = useState("");

  // Handle Input Change
  const handelchange = (field, e) => {
    setInput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  // Login and Signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(
          auth,
          input.email,
          input.password,
        );

        setUser(result.user.email);
        navigate("/trips");
      } else {
        const result = await signInWithEmailAndPassword(
          auth,
          input.email,
          input.password,
        );

        setUser(result.user.email);
        navigate("/trips");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);

      setUser(result.user.email);
      navigate("/trips");
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return (
    <Container className="min-vh-100 d-flex justify-content-center align-items-center">
      <Row className="w-100 justify-content-center">
        <Col xs={12} md={7} lg={5}>
          <Card className="shadow border-0 rounded-4">
            <Card.Body className="p-4 p-md-5">
              <h2 className="text-center fw-bold mb-2">
                {isSignup ? "Create Account" : "Login Page"}
              </h2>

              <p className="text-center text-muted mb-4">
                {isSignup ? "Create your new account" : "Login to your account"}
              </p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={input.email}
                    onChange={(e) => handelchange("email", e)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={input.password}
                    onChange={(e) => handelchange("password", e)}
                    required
                  />
                </Form.Group>

                <Button type="submit" variant="primary" className="w-100 mb-3">
                  {isSignup ? "Sign Up" : "Login"}
                </Button>
              </Form>

              <div className="text-center text-muted mb-3">OR</div>

              <Button
                type="button"
                variant="outline-dark"
                className="w-100 mb-3"
                onClick={handleGoogleLogin}
              >
                Continue With Google
              </Button>

              <p className="text-center mb-0">
                {isSignup ? "Already have an account?" : "New user?"}

                <Button
                  variant="link"
                  className="text-decoration-none"
                  onClick={() => setIsSignup(!isSignup)}
                >
                  {isSignup ? "Login" : "Create Account"}
                </Button>
              </p>

              {user && (
                <div className="alert alert-success text-center mt-3 mb-0">
                  Welcome, {user}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
