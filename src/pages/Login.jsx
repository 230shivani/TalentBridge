import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();
  const [role, setRole] = useState("candidate");

  const handleLogin = () => {

    setIsLoggedIn(true);

    if (role === "candidate") navigate("/candidate/dashboard");
    else if (role === "employer") navigate("/employer/dashboard");
    
    else navigate("/");
  };

  return (

    <section className="login-wrapper">

      {/* LEFT DESIGN */}
      <div className="login-left">
        <h1>WELCOME</h1>
        <p>
          Access your SoftMech job dashboard and continue your hiring journey
        </p>
      </div>

      {/* RIGHT FORM */}
      <div className="login-card">

        <h2>Sign in</h2>

        <div className="role-switch">
  <button
    className={role === "candidate" ? "role-btn active" : "role-btn"}
    onClick={() => setRole("candidate")}
  >
    Candidate
  </button>

  <button
    className={role === "employer" ? "role-btn active" : "role-btn"}
    onClick={() => setRole("employer")}
  >
    Employer
  </button>
</div>


        <input
  type="text"
  placeholder="Email address or mobile number"
/>

        <input type="password" placeholder="Password" />

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login 
        </button>

        <p className="login-links">
          Forgot password? <Link to="/forgot-password">Reset</Link>
        </p>

        <p className="login-links">
          New user? <Link to="/register">Create account</Link>
        </p>

      </div>

    </section>
  );
}


