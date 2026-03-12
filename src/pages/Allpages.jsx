import { Link } from "react-router-dom";

export default function Register() {
  return (
    <section className="auth-page">
      <div className="auth-left">
        <span className="badge">CREATE ACCOUNT</span>
        <h1>Join thousands of professionals hiring & getting hired</h1>

        <ul className="auth-points">
          <li>✔ Verified companies</li>
          <li>✔ Secure hiring</li>
          <li>✔ Subscription based access</li>
        </ul>
      </div>

      <div className="auth-card">
        <h3>Create your free account</h3>

        <select>
          <option>Candidate</option>
          <option>Employer</option>
        </select>

        <input placeholder="Full Name" />
        <input placeholder="Email Address" />
        <input placeholder="Mobile Number" />
        <input type="password" placeholder="Password" />

        <button className="btn-fill full">
          Register
        </button>

        <p className="info-text">
          ⏳ Account will be activated after admin verification
        </p>

        <p className="auth-link">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </section>
  );
}
