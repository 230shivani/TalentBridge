import { Link } from "react-router-dom";

export default function JobFair() {
  return (
    <div className="jobfair-page">

      {/* HERO */}
      <section className="jobfair-hero">
        <h1>WELCOME TO JOB FAIR</h1>
        <p>Apply for verified online & company job fairs</p>
      </section>

      {/* CARDS */}
      <section className="jobfair-container">

        {/* CARD 1 */}
        <Link to="/job-fair/vision-india" className="jobfair-card">
          <span className="jobfair-tag">Online Job Fair</span>

          <h3>VISION INDIA ROZGAR UTSAV</h3>
          <p className="jobfair-date">
            Last Date: <strong>16-02-2026</strong>
          </p>

          <button className="jobfair-btn">
            Click To View Jobs
          </button>
        </Link>

        {/* CARD 2 */}
        <Link to="/job-fair/ashok-leyland" className="jobfair-card">
          <span className="jobfair-tag green">Company Drive</span>

          <h3>ASHOK LEYLAND</h3>
          <p className="jobfair-date">Multiple Locations</p>

          <button className="jobfair-btn">
            Click To View Jobs
          </button>
        </Link>

      </section>
    </div>
  );
}
