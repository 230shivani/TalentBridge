import { Link } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const [role, setRole] = useState("candidate");

  return (
    <div className="auth-wrapper">
      <div className="auth-box">

        {/* LEFT */}
        <div className="auth-left">
          <span className="auth-badge">CREATE ACCOUNT</span>

          <h1>
            Start your career journey with <br />
            <span>SoftMech</span>
          </h1>

          <p>
            Find jobs, connect with companies, and grow your career faster.
          </p>

          <ul>
            <li>✔ Verified job opportunities</li>
            <li>✔ Trusted employers</li>
            <li>✔ Faster hiring process</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="auth-card">
          <h3>Create your account</h3>
          <p className="muted">Register as candidate or employer</p>

          <div className="role-switch">
            <button
              className={role === "candidate" ? "active" : ""}
              onClick={() => setRole("candidate")}
            >
              Candidate
            </button>
            <button
              className={role === "employer" ? "active" : ""}
              onClick={() => setRole("employer")}
            >
              Employer
            </button>
          </div>

          <input placeholder="Full Name" />
          <input placeholder="Email Address" />
          <input placeholder="Mobile Number" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

          <button className="submit-btn">Create Account</button>

          <p className="info-text">
            Your account will be activated after admin verification
          </p>

          <p className="auth-link">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
