import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <h1>Welcome to Student Portal</h1>
      <div className="mt-4">
        <button
          className="btn btn-primary me-3"
          onClick={() => navigate('/login')}
        >
          Login
        </button>
        <button
          className="btn btn-success"
          onClick={() => navigate('/register')}
        >
          Registration
        </button>
      </div>
    </div>
  );
}

export default Home;