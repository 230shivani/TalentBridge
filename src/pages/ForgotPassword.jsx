import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [otpSent, setOtpSent] = useState(false);

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h3>Reset Password</h3>

        <input placeholder="Email Address" />

        {!otpSent ? (
          <button
            className="btn-fill full"
            onClick={() => setOtpSent(true)}
          >
            Get OTP
          </button>
        ) : (
          <>
            <input placeholder="Enter OTP" />
            <input type="password" placeholder="New Password" />
            <button className="btn-fill full">Update Password</button>
          </>
        )}

        <p className="auth-link">
          Back to <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}
