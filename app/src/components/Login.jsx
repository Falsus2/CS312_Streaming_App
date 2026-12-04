import React, { useState } from 'react'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'
import ErrorPopup from './ErrorPopup';

function Login(props) {

  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    try {
      await axios.post("/api/login", { username, password });
      await props.startSession();
      navigate("/");
    } catch (err) {
      setError(err.response?.data.error || "An error occured.");
    }
  }

  return (
    <section className="container-fluid min-vh-100 d-flex align-items-center justify-content-center text-center">
      <div className="col-lg-2 col-md-8 mx-auto">
        <h1 className="fw-light">Login</h1>
        {error && (
          <ErrorPopup error={error} close={() => setError("")}/>
        )}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className="form-control" required />
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-control" required />
          </div>
          <div className="pt-2">
            Not a member? <Link to="/signup">Register</Link>
          </div>
          <button type="submit" className="btn btn-primary mt-3">Sign In</button>
        </form>
      </div>
    </section>
  )
}

export default Login