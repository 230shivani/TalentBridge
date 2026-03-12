import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  const jobs = [
    {
      id: 1,
      title: "Business Development Executive",
      company: "SoftMech Solutions",
      location: "Noida",
      experience: "1–3 Years",
      salary: "₹4–6 LPA",
      match: "75%",
      skills: ["Sales", "Communication", "CRM"],
      posted: "2 days ago",
      applicants: 25,
      type: "Full Time",
    },
    {
      id: 2,
      title: "Business Development Executive",
      company: "SoftMech Solutions",
      location: "Noida",
      experience: "1–3 Years",
      salary: "₹4–6 LPA",
      match: "75%",
      skills: ["Sales", "Communication", "CRM"],
      posted: "2 days ago",
      applicants: 25,
      type: "Full Time",
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="company-hero">
        <h1>{categoryName.replace(/-/g, " ")}</h1>
        <p>Explore verified jobs available in this category</p>
      </section>

      {/* PAGE BODY */}
      <section className="category-page">
        <div className="category-layout">

          {/* FILTERS */}
          <aside className="category-filters">
            <div className="filter-box">
              <h4>Job Type</h4>
              <label><input type="checkbox" /> Full Time</label>
              <label><input type="checkbox" /> Part Time</label>
              <label><input type="checkbox" /> Freelance</label>
            </div>

            <div className="filter-box">
              <h4>Experience</h4>
              <label><input type="checkbox" /> Fresher</label>
              <label><input type="checkbox" /> 1–3 Years</label>
              <label><input type="checkbox" /> 3+ Years</label>
            </div>

            <div className="filter-box">
              <h4>Location</h4>
              <label><input type="checkbox" /> Noida</label>
              <label><input type="checkbox" /> Delhi</label>
              <label><input type="checkbox" /> Remote</label>
            </div>
          </aside>

          {/* JOB LIST */}
          <main className="category-jobs">
            <div className="jobs-header">
              <div>
                <h3>Available Jobs</h3>
                <p className="result-count">
                  Showing <strong>1–10</strong> of <strong>245 jobs</strong>
                </p>
              </div>

              <select>
                <option>Sort by Latest</option>
                <option>Highest Salary</option>
                <option>Most Relevant</option>
              </select>
            </div>

            {/* JOB CARDS */}
            {jobs.map((job) => (
              <div
                key={job.id}
                className="job-card premium"
                onClick={() => navigate(`/job/${job.id}`)}
              >
                <div className="job-top">
                  <span className="job-type">{job.type}</span>
                  <button
                    className="save-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    ♡
                  </button>
                </div>

                <h4>{job.title}</h4>
                <p className="company">{job.company}</p>

                <div className="job-meta">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.experience}</span>
                  <span>💰 {job.salary}</span>
                </div>

                <p className="match-score">
                  ✔ {job.match} match with your profile
                </p>

                <div className="skill-tags">
                  {job.skills.map((skill, i) => (
                    <span key={i}>{skill}</span>
                  ))}
                </div>

                <div className="job-extra">
                  <span>📅 Posted {job.posted}</span>
                  <span>👥 {job.applicants} applicants</span>
                </div>

                <div className="job-actions">
                  <button
                    className="apply-primary"
                    onClick={(e) => {
                      e.stopPropagation();   // 🔥 overlap / conflict fix
                      navigate(`/apply/${job.id}`);
                    }}
                  >
                    Apply Now
                  </button>

                  <button
                    className="view-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/job/${job.id}`);
                    }}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </main>

        </div>
      </section>

      <Footer />
    </>
  );
}


