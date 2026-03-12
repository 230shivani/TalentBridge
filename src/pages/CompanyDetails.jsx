import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./CompanyDetails.css";

/* ✅ ADDED: Featured jobs (fallback when jobs = 0) */
const featuredJobs = [
  {
    id: "sm-101",
    title: "Frontend Developer (React)",
    experience: "0–2 Years",
    salary: "₹4 – 6 LPA",
    location: "Noida / Hybrid"
  },
  {
    id: "sm-102",
    title: "Backend Developer (Node.js)",
    experience: "1–3 Years",
    salary: "₹5 – 8 LPA",
    location: "Noida"
  },
  {
    id: "sm-103",
    title: "UI/UX Designer",
    experience: "0–2 Years",
    salary: "₹3 – 5 LPA",
    location: "Remote"
  }
];

const CompanyDetails = ({ jobs = [] }) => {
  /* ✅ ADDED: data source logic */
  const jobsToShow = jobs.length > 0 ? jobs : featuredJobs;

  return (
    <>
      <Navbar />

      {/* COMPANY HEADER */}
      <section className="nk-company-header">
        <div className="nk-company-card">
          <img src="/softmechsolutions.jpeg" alt="SoftMech" />

          <div className="nk-company-info">
            <h1>
              SoftMech Solutions <span>⭐ 4.6</span>
            </h1>
            <p className="nk-tagline">
              Smart recruitment & IT solutions for modern careers
            </p>

            <div className="nk-tags">
              <span>IT Services</span>
              <span>Job-Tech</span>
              <span>B2B</span>
              <span>B2C</span>
            </div>
          </div>

          <button className="nk-follow-btn">+ Follow</button>
        </div>
      </section>

      {/* TABS */}
      <div className="nk-tabs">
        <span className="active">Jobs</span>
        <span>Overview</span>
        <span>Reviews</span>
      </div>

      {/* MAIN CONTENT */}
      <section className="nk-main">
        {/* LEFT */}
        <div className="nk-left">
          <h3>{jobsToShow.length} Job openings at SoftMech</h3>

          <div className="nk-filters">
            <select><option>Department</option></select>
            <select><option>Location</option></select>
            <select><option>Experience</option></select>
          </div>

          {/* ✅ UPDATED: map on jobsToShow */}
          {jobsToShow.map(job => (
            <div className="nk-job-card" key={job.id}>
              <div>
                <h4>{job.title}</h4>
                <p className="nk-company">
                  SoftMech Solutions ⭐ 4.6
                </p>

                <div className="nk-job-meta">
                  <span>💼 {job.experience}</span>
                  <span>💰 {job.salary}</span>
                  <span>📍 {job.location}</span>
                </div>

                <p className="nk-desc">
                  We are looking for motivated professionals with strong
                  fundamentals and hands-on experience on real-world projects.
                </p>

                <div className="nk-skills">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
              </div>

              <div className="nk-job-right">
                <span className="nk-new">New</span>

                {/* ✅ Apply Now (existing apply page) */}
                <Link
                  to={`/apply/${job.id}`}
                  className="nk-apply-btn"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="nk-right">
          <div className="nk-box">
            <h4>Reviews by Job Profile</h4>
            <p>⭐ 5.0 – Software Developer</p>
            <p>⭐ 4.9 – Frontend Engineer</p>
            <p>⭐ 4.8 – Backend Developer</p>
          </div>

          <div className="nk-box">
            <h4>Why SoftMech?</h4>
            <ul>
              <li>✔ Learning focused culture</li>
              <li>✔ Real project exposure</li>
              <li>✔ Supportive management</li>
              <li>✔ Career growth</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default CompanyDetails;
