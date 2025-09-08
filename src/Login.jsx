import React, { useState } from "react";
import { useLocation, Navigate } from "react-router-dom";
import { useAuth } from './context/AuthContext'; // <-- MOVED TO THE TOP
import api from "./utils/api";

const Login = () => {
  const [error, setError] = useState(null);
  const { user } = useAuth(); // This will now work correctly
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  // If user is already logged in, redirect them
  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const { username, password } = e.target.elements;
      await api.post("/user/login/", {
        username: username.value,
        password: password.value,
      });
      // On success, force a full page reload to update AuthContext
      window.location.href = from;
    } catch (err) {
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'left' }}>
      <h1>Login Page</h1>
      <form onSubmit={handleLogin}>
        <div>
          <label>Username: </label>
          <input type="text" name="username" required />
        </div>
        <div style={{ marginTop: '1rem' }}>
          <label>Password: </label>
          <input type="password" name="password" required />
        </div>
        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
        <button type="submit" style={{ marginTop: '1rem' }}>Login</button>
      </form>
    </div>
  );
};

export default Login;