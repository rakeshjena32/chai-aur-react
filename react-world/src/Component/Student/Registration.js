import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../Redux/auth/authActions";

function Registration() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Password: "",
    Gender: "",
    Course: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleregitrationSubmit = async (e) => {
    e.preventDefault();
    try {
      // Dispatch Redux action to register and await returned data
      const data = await dispatch(register(formData));
      // If the thunk resolved, consider registration successful
      alert('Registration Successful!');
      // Reset form
      setFormData({ Name: '', Email: '',Password:'', Gender: '', Course: '' });
      navigate('/login');
      return data;
    } catch (err) {
      // Thunk rethrows on error — log for debugging (UI shows error from Redux state)
      console.error('Registration failed:', err);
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
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-md-offset-3 mt-5 mx-auto">
            <form
              onSubmit={handleregitrationSubmit}
              className="border p-4 rounded shadow-sm bg-light"
            >
              <h2 className="mb-4">Student Registration Form</h2>
              {error && <div className="alert alert-danger">{error}</div>}
              {loading && <div className="alert alert-info">Registering...</div>}
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="Name"
                  value={formData.Name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  name="Email"
                  value={formData.Email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="Password"
                  className="form-control"
                  name="Password"
                  value={formData.Password}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Gender</label>
                <select
                  className="form-select"
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Course</label>
                <input
                  type="text"
                  className="form-control"
                  name="Course"
                  value={formData.Course}
                  onChange={handleChange}
                  placeholder="e.g., B.Tech, B.Sc, MBA"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default Registration;
