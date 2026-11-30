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

    const response = await axios.post("/login", {
      username: username,
      password: password
    });

    if (response.data.success) {
      await props.startSession();
      navigate("/");
    } else {
      setError("Username or password incorrect.");
    }
  }

  return (
    <section className="text-center container">
      <div className="row py-lg-5">
        <div className="col-lg-6 col-md-8 mx-auto">
          <h1 className="fw-light">Login</h1>
          {error && (
            <ErrorPopup error={error} close={() => setError("")}/>
          )}
          <form onSubmit={handleSubmit}>
            <div className="row">
              <label htmlFor="username">Username</label>
              <input type="text" id="username" className="form-control" required />
              <label htmlFor="password">Password</label>
              <input type="password" id="password" className="form-control" required />
            </div>
            <div className="text-center pt-2">
              Not a member? <Link to="/signup">Register</Link>
            </div>
            <button type="submit" className="btn btn-primary mt-3">Sign In</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Login