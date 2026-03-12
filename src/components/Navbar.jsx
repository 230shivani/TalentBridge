import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <Link to="/">
          <img
            src="/Talent-removebg-preview.png"
            alt="TalentBridge Logo"
            className="logo-img"
          />
        </Link>
      </div>

      {/* HAMBURGER */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* DESKTOP MENU */}
      <ul className="nav-links">

        {/* HOME MEGA */}
        <li className="mega-parent">
          <span className="nav-title">Home</span>
          <div className="mega-menu">
            <div className="mega-column">
              <h4>Quick Access</h4>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/saved">Saved Jobs</Link>
              <Link to="/notifications">Notifications</Link>
            </div>

            <div className="mega-column">
              <h4>Explore</h4>
              <Link to="/jobs">Trending Jobs</Link>
              <Link to="/companies">Top Companies</Link>
              <Link to="/job-fair">Latest Walkins</Link>
            </div>

            <div className="mega-column highlight">
              <h4>Start Here</h4>
              <p>Create profile & start applying instantly.</p>
              <Link to="/register" className="mega-btn">
                Create Profile
              </Link>
            </div>
          </div>
        </li>

        {/* JOBS */}
        <li>
          <Link to="/jobs">Jobs</Link>
        </li>

        {/* COMPANIES MEGA */}
        <li className="mega-parent">
          <span className="nav-title">Companies</span>

          <div className="mega-menu">

            <div className="mega-column">
              <h4>Explore Categories</h4>
              <Link to="/companies?type=unicorn">Unicorn</Link>
              <Link to="/companies?type=mnc">MNC</Link>
              <Link to="/companies?type=startup">Startup</Link>
              <Link to="/companies?type=product">Product Based</Link>
              <Link to="/companies?type=internet">Internet</Link>
            </div>

            <div className="mega-column">
              <h4>Explore Collections</h4>
              <Link to="/companies/top">Top Companies</Link>
              <Link to="/companies/it">IT Companies</Link>
              <Link to="/companies/fintech">Fintech</Link>
              <Link to="/companies/sponsored">Sponsored</Link>
              <Link to="/companies/featured">Featured</Link>
            </div>

            <div className="mega-column">
              <h4>Research Companies</h4>
              <Link to="/interview-questions">Interview Questions</Link>
              <Link to="/salary">Company Salaries</Link>
              <Link to="/reviews">Company Reviews</Link>
              <Link to="/salary-calculator">Salary Calculator</Link>
            </div>

          </div>
        </li>

        {/* JOB FAIR */}
        <li>
          <Link to="/job-fair">Job Fair</Link>
        </li>

        {/* RESOURCES */}
        <li>
          <Link to="/blog">Resources</Link>
        </li>

        {/* SERVICES */}
        <li>
          <Link to="/subscription">Services</Link>
        </li>

      </ul>

      {/* DESKTOP LOGIN */}
      <div className="nav-actions">
        <Link to="/login" className="btn-fill">Login</Link>
      </div>

      {/* MOBILE DROPDOWN */}
      <div className={`mobile-dropdown ${menuOpen ? "show" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/jobs" onClick={() => setMenuOpen(false)}>Jobs</Link>
        <Link to="/companies" onClick={() => setMenuOpen(false)}>Companies</Link>
        <Link to="/job-fair" onClick={() => setMenuOpen(false)}>Job Fair</Link>
        <Link to="/blog" onClick={() => setMenuOpen(false)}>Resources</Link>
        <Link to="/subscription" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
        <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
      </div>

    </nav>
  );
}
