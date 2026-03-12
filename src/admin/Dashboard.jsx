export default function AdminDashboard() {
  return (
    <section className="dashboard">
      <h2>Admin Panel</h2>

      <div className="dash-grid">
        <div className="dash-card">
          <h4>Pending Users</h4>
          <span>5</span>
        </div>

        <div className="dash-card">
          <h4>Pending Jobs</h4>
          <span>7</span>
        </div>

        <div className="dash-card">
          <h4>Subscriptions</h4>
          <span>14</span>
        </div>
      </div>

      <div className="admin-table">
        <p>✔ Approve / Reject users & jobs</p>
      </div>
    </section>
  );
}
