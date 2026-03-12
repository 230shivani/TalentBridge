export default function JobFairDetails() {
  return (
    <div className="jobfair-details-page">

      {/* HERO */}
      <section className="jobfair-details-hero">
        <h1>VISION INDIA ROZGAR UTSAV</h1>
        <p>Last Date For Application: 16-02-2026</p>
        <span>Venue: Online Job Fair</span>
      </section>

      {/* JOB LIST */}
      <section className="jobfair-jobs">

        <div className="jobfair-job-card">
          <div>
            <h4>Profile: Trainee</h4>
            <p className="company">
              Company: SMR Automotive System India Ltd
            </p>

            <div className="jobfair-meta">
              <span>₹15,218 – 16,328 / Month</span>
              <span>Exp: 0 – 0 Years</span>
              <span>Openings: 50</span>
            </div>

            <p className="location">Location: Pune</p>
          </div>

          <button className="apply-btn">Apply</button>
        </div>

        <div className="jobfair-job-card">
          <div>
            <h4>Profile: Associate Operator</h4>
            <p className="company">
              Company: Furukawa Minda Electric Pvt. Ltd.
            </p>

            <div className="jobfair-meta">
              <span>₹14,045 – 14,747 / Month</span>
              <span>Exp: 0 – 1 Years</span>
              <span>Openings: 70</span>
            </div>

            <p className="location">Location: Pune</p>
          </div>

          <button className="apply-btn">Apply</button>
        </div>

      </section>
    </div>
  );
}
