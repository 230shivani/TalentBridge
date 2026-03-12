export default function Footer() {
  return (
    <footer className="jp-footer">
      <div className="jp-footer-grid">

        {/* COMPANY */}
        <div>
          <h4>Company</h4>
          <a>About Us</a>
          <a>Contact Us</a>
          <a>Our Services</a>
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4>Quick Links</h4>
          <a>Find Jobs</a>
          <a>Browse Companies</a>
          <a>Create Profile</a>
          <a>Post a Job</a>
          <a>Subscriptions</a>
        </div>

        {/* CONTACT */}
        <div>
          <h4>Contact</h4>
          <p>📍 Noida,  India</p>
          <p>📞 +91 9999569500</p>
          <p>✉️ support@talentbridge.in</p>

          <div className="jp-socials">
            <span>🌐</span>
            <span>💼</span>
            <span>🐦</span>
            <span>📸</span>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4>Newsletter</h4>
          <p>
            Get latest job updates, hiring alerts and career tips
            directly in your inbox.
          </p>

          <div className="jp-newsletter">
            <input type="email" placeholder="Your email" />
            <button>Sign Up</button>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="jp-footer-bottom">
        <p>© 2025 Talent Bridge Job Portal. All Rights Reserved.</p>
        <div className="jp-bottom-links">
          <span>Home</span>
          <span>Cookies</span>
          <span>Help</span>
          <span>FAQs</span>
        </div>
      </div>
    </footer>
  );
}

