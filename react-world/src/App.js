
import React from 'react';
import './App.css';
import Registration from './Component/Student/Registration';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Component/Home/Home';
import Login from './Component/Student/Login';
import Dashboard from './Component/Student/Dashboard';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>

  );
}

export default App;
