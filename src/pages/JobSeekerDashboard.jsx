import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import "./Dashboard.css"; // Wahi CSS use hogi jo Employer mein thi

const data = [
  { name: 'Wk 1', views: 20, apps: 5 },
  { name: 'Wk 2', views: 50, apps: 12 },
  { name: 'Wk 3', views: 40, apps: 18 },
  { name: 'Wk 4', views: 90, apps: 25 },
];

export default function CandidateDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const myApplications = [
    { id: 1, role: "Senior React Developer", company: "SoftMech Solutions", type: "Remote", status: "Interview", date: "Applied 2 days ago", logo: "💻" },
    { id: 2, role: "UI/UX Designer", company: "Creative Tech", type: "Full-Time", status: "Pending", date: "Applied 5 days ago", logo: "🎨" },
    { id: 3, role: "Node.js Engineer", company: "Web Flow", type: "Contract", status: "Rejected", date: "Applied 1 week ago", logo: "⚙️" },
  ];

  const savedJobs = [
    { id: 1, title: "Frontend Lead", company: "Google", location: "Bangalore", salary: "₹25L - ₹40L", logo: "G" },
    { id: 2, title: "Product Designer", company: "Amazon", location: "Remote", salary: "₹18L - ₹30L", logo: "A" },
  ];

  return (
    <div className="emd-main-container">
      {/* SIDEBAR - Exactly same as Employer UI */}
      <aside className={`emd-sidebar ${menuOpen ? "open" : ""}`}>
        <a href="#" className={`emd-sidebar-item ${activePage === "dashboard" ? "active" : ""}`} 
           onClick={() => setActivePage("dashboard")}>📊 My Dashboard</a>
        
        <a href="#" className={`emd-sidebar-item ${activePage === "applied" ? "active" : ""}`} 
           onClick={() => setActivePage("applied")}>💼 Applied Jobs</a>
        
        <a href="#" className={`emd-sidebar-item ${activePage === "saved" ? "active" : ""}`} 
           onClick={() => setActivePage("saved")}>⭐ Saved Jobs</a>

        <a href="#" className={`emd-sidebar-item ${activePage === "profile" ? "active" : ""}`} 
           onClick={() => setActivePage("profile")}>👤 My Profile</a>

        <a href="#" className={`emd-sidebar-item ${activePage === "settings" ? "active" : ""}`} 
           onClick={() => setActivePage("settings")}>⚙️ Settings</a>
        
        <div style={{ marginTop: 'auto' }}>
          <a href="#" className="emd-sidebar-item logout-btn">🚪 Log Out</a>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="emd-content-body">
        <button className="emd-menu-btn" onClick={() => setMenuOpen(!menuOpen)}></button>

        {/* BLUE HERO STRIP - Same Style */}
        <div className="emd-hero-strip">
          <div className="hero-left">
            <h1>Welcome back, Amit Kumar 👋</h1>
            <p>You have 3 active interviews this week. Good luck!</p>
            <button className="emd-orange-btn" onClick={() => setActivePage("applied")}>View Applications</button>
          </div>
          <div className="hero-icon-bg">🚀</div>
        </div>

        {/* 1. DASHBOARD SECTION */}
        {activePage === "dashboard" && (
          <>
            <div className="emd-stats-grid">
              <div className="emd-stat-card">
                <div><p>Applied Jobs</p><h2 className="emd-stat-val">24</h2><span className="stat-sub">+3 new</span></div>
                <div className="stat-icon-large">💼</div>
              </div>
              <div className="emd-stat-card">
                <div><p>Shortlisted</p><h2 className="emd-stat-val">08</h2><span className="stat-sub">Top 5%</span></div>
                <div className="stat-icon-large">⭐</div>
              </div>
              <div className="emd-stat-card">
                <div><p>Profile Views</p><h2 className="emd-stat-val">1.2k</h2><span className="stat-sub">+15% increase</span></div>
                <div className="stat-icon-large">👁️</div>
              </div>
            </div>

            <div className="emd-lower-grid">
              <div className="emd-white-box emd-performance-box">
                <div className="emd-box-header">
                  <h3>Application Activity</h3>
                  <select className="emd-mini-select"><option>This Month</option></select>
                </div>
                <div style={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="emd-white-box emd-profile-card">
                <h3>Profile Score</h3>
                <div className="emd-circle-wrap">
                  <div className="emd-circle-inner">92%</div>
                </div>
                <p className="profile-text">Your profile is almost complete! Add a video intro to stand out.</p>
                <button className="emd-blue-btn">Update Resume</button>
              </div>
            </div>
          </>
        )}

        {/* 2. APPLIED JOBS SECTION (Same Table Style as Employer) */}
        {activePage === "applied" && (
          <div className="emd-applications-container">
            <div className="emd-section-header">
              <h2>My Applications</h2>
              <p>Tracking {myApplications.length} active jobs</p>
            </div>
            <div className="emd-app-table-wrapper">
              <table className="emd-app-table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Date Applied</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myApplications.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="candidate-cell">
                          <span className="candidate-avatar">{app.logo}</span>
                          <span className="candidate-name">{app.company}</span>
                        </div>
                      </td>
                      <td>{app.role}</td>
                      <td>{app.date}</td>
                      <td><span className={`status-tag ${app.status.toLowerCase()}`}>{app.status}</span></td>
                      <td><button className="emd-blue-btn" style={{padding: '5px 12px', fontSize: '12px'}}>Details</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}