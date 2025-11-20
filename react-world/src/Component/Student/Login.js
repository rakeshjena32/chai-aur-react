import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login, getUserProfile } from "../../Redux/auth/authActions"; // adjust path as needed

function LoginForm() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await dispatch(login(loginData.email, loginData.password));
      localStorage.setItem("token", data.token); // store JWT
      dispatch(getUserProfile()); // fetch profile
      navigate("/Dashboard"); // redirect after login
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-secondary mt-3"
        onClick={() => navigate("/")}
      >
        Go to Home
      </button>
      <div className="container mt-5">
        <form
          onSubmit={handleLoginSubmit}
          className="border p-4 rounded shadow-sm bg-light col-md-6 mx-auto"
        >
          <h2 className="mb-4 text-center">Login Form</h2>

          <div className="mb-3">
            <label className="form-label">userName</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={loginData.email}
              onChange={handleLoginChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default LoginForm;