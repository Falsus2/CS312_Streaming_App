import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import ErrorPopup from './ErrorPopup';

function Signup(props) {
  
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  async function handleSubmit(e) {
    e.preventDefault();
    
    const name = e.target.name.value
    const username = e.target.username.value;
    const password = e.target.password.value;
    const email = e.target.email.value;

    try {
      await axios.post("/api/signup", { name, username, password, email });
      await props.startSession();
      navigate("/");
    } catch (err) {
      setError(err.response?.data.error || "An error occured.");
    }
  }
  
  return (
    <section className="container-fluid min-vh-100 d-flex align-items-center justify-content-center text-center pl-0">
      <div className="col-lg-4 col-md-8 mx-auto">
        <h1 className="fw-light">Create Account</h1>
        {error && (
          <ErrorPopup error={error} close={() => setError("")}/>
        )}
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" className="form-control" required />
            </div>
            <div className="col">
              <label htmlFor="email">Email</label>
              <input type="text" id="email" className="form-control" required />
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label htmlFor="username">Username</label>
              <input type="text" id="username" className="form-control" required />
            </div>
            <div className="col">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" className="form-control" required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-3">Create Account</button>
        </form>
      </div>
    </section>
  )
}

export default Signup