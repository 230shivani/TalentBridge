import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import "./Dashboard.css";

const data = [
  { name: '1 Apr', views: 40, apps: 24, short: 10 },
  { name: '7 Apr', views: 80, apps: 45, short: 20 },
  { name: '15 Apr', views: 60, apps: 70, short: 35 },
  { name: '22 Apr', views: 120, apps: 50, short: 45 },
  { name: '30 Apr', views: 90, apps: 85, short: 60 },
];

export default function EmployerDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const postedJobs = [
  { id: 1, title: "Senior React Developer", type: "Full-Time", location: "Remote", apps: 45, views: 1200, status: "Active", date: "Posted on 02 Mar" },
  { id: 2, title: "UI/UX Designer", type: "Contract", location: "Noida, India", apps: 12, views: 450, status: "Active", date: "Posted on 05 Mar" },
  { id: 3, title: "Backend Engineer (Node.js)", type: "Full-Time", location: "Bangalore", apps: 89, views: 3200, status: "Closed", date: "Posted on 20 Feb" },
];
const applications = [
    { id: 1, name: "Arjun Mehta", role: "Senior React Developer", exp: "5 Years", status: "Interview", date: "2 hours ago", img: "👨‍💻" },
    { id: 2, name: "Sneha Kapoor", role: "UI/UX Designer", exp: "3 Years", status: "Pending", date: "5 hours ago", img: "👩‍🎨" },
    { id: 3, name: "Rahul Verma", role: "Backend Engineer", exp: "4 Years", status: "Shortlisted", date: "Yesterday", img: "👨‍💻" },
  ];
  
const shortlistedCandidates = [
  { id: 1, name: "Ishaan Sharma", role: "Senior React Developer", match: "95%", exp: "6 Years", skills: ["React", "Node.js", "AWS"], img: "👨‍💻", status: "Highly Qualified" },
  { id: 2, name: "Ananya Iyer", role: "UI/UX Designer", match: "92%", exp: "4 Years", skills: ["Figma", "Adobe XD", "Prototyping"], img: "👩‍🎨", status: "Top Talent" },
  { id: 3, name: "Vikram Goel", role: "Backend Engineer", match: "88%", exp: "5 Years", skills: ["Python", "Django", "PostgreSQL"], img: "👨‍💻", status: "Strong Match" },
];


const candidates = [
  { id: 1, name: "Rahul Sharma", role: "Java Developer", exp: "5 Years", location: "Bangalore, India", skills: ["Java", "Spring Boot", "AWS"], img: "👨‍💻", rating: 4.5 },
  { id: 2, name: "Priya Patel", role: "Frontend Lead", exp: "7 Years", location: "London, UK", skills: ["React", "Angular", "Vue.js"], img: "👩‍💻", rating: 4.8 },
  { id: 3, name: "Sam Wilson", role: "Data Scientist", exp: "3 Years", location: "New York, USA", skills: ["Python", "TensorFlow", "SQL"], img: "👨‍💻", rating: 4.2 },
  { id: 4, name: "Sneha Reddy", role: "UI/UX Designer", exp: "4 Years", location: "Noida, India", skills: ["Figma", "Sketch", "Adobe XD"], img: "👩‍🎨", rating: 4.6 },

  
];

const analyticsData = [
  { month: 'Jan', applications: 400, hires: 24, interviews: 120 },
  { month: 'Feb', applications: 300, hires: 18, interviews: 90 },
  { month: 'Mar', applications: 500, hires: 35, interviews: 150 },
  { month: 'Apr', applications: 750, hires: 48, interviews: 210 },
];

const sourceData = [
  { name: 'Direct', value: 400, color: '#3b82f6' },
  { name: 'Referral', value: 300, color: '#10b981' },
  { name: 'Social', value: 200, color: '#f59e0b' },
];
const [activeSettingTab, setActiveSettingTab] = useState("general");
  return (
    <div className="emd-main-container">
      {/* SIDEBAR */}
      <aside className={`emd-sidebar ${menuOpen ? "open" : ""}`}>
        <a href="#" className={`emd-sidebar-item ${activePage === "dashboard" ? "active" : ""}`} 
           onClick={() => setActivePage("dashboard")}>📊 Dashboard</a>
        
        <a href="#" className={`emd-sidebar-item ${activePage === "postJob" ? "active" : ""}`} 
           onClick={() => setActivePage("postJob")}>📝 Post a Job</a>
        
        
<a href="#" className={`emd-sidebar-item ${activePage === "manageJobs" ? "active" : ""}`} 
   onClick={() => setActivePage("manageJobs")}>💼 Manage Jobs</a>

        {/* Sidebar mein is line ko update karein */}
<a href="#" className={`emd-sidebar-item ${activePage === "applications" ? "active" : ""}`} 
   onClick={() => setActivePage("applications")}>
   👥 Applications <span className="emd-badge">24</span>
</a>
        <a href="#" className={`emd-sidebar-item ${activePage === "shortlisted" ? "active" : ""}`} 
   onClick={() => setActivePage("shortlisted")}>
   ⭐ Shortlisted
</a>
          
<a href="#" className={`emd-sidebar-item ${activePage === "candidates" ? "active" : ""}`} 
   onClick={() => setActivePage("candidates")}>
   🕵️ Candidates
</a>
        <a href="#" className={`emd-sidebar-item ${activePage === "analytics" ? "active" : ""}`} 
   onClick={() => setActivePage("analytics")}>
   📉 Analytics
</a>  
   
     <a href="#" className={`emd-sidebar-item ${activePage === "settings" ? "active" : ""}`} 
   onClick={() => setActivePage("settings")}>
   ⚙️ Settings
</a>  
        
        
        <div style={{ marginTop: 'auto' }}>
          <a href="#" className="emd-sidebar-item logout-btn">🚪 Log Out</a>
        </div>
      </aside>

{/* MAIN CONTENT AREA */}
      <main className="emd-content-body">
        <button className="emd-menu-btn" onClick={() => setMenuOpen(!menuOpen)}></button>

        {/* BLUE HERO STRIP */}
        <div className="emd-hero-strip">
          <div className="hero-left">
            <h1>Welcome back, SoftMech Solutions 👋</h1>
            <p>Manage your jobs & hire faster</p>
            <button className="emd-orange-btn" onClick={() => setActivePage("postJob")}>+ Post New Job</button>
          </div>
          <div className="hero-icon-bg">📋</div>
        </div>

        {/* 1. DASHBOARD SECTION */}
        {activePage === "dashboard" && (
          <>
            <div className="emd-stats-grid">
              <div className="emd-stat-card">
                <div><p>Active Jobs</p><h2 className="emd-stat-val">15</h2><span className="stat-sub">+ 2 this week</span></div>
                <div className="stat-icon-large">💼</div>
              </div>
              <div className="emd-stat-card">
                <div><p>Total Applications</p><h2 className="emd-stat-val">248</h2><span className="stat-sub">+ 28 today</span></div>
                <div className="stat-icon-large">👥</div>
              </div>
              <div className="emd-stat-card">
                <div><p>Shortlisted</p><h2 className="emd-stat-val">54</h2><span className="stat-sub">+ 5 new</span></div>
                <div className="stat-icon-large">⭐</div>
              </div>
            </div>

            <div className="emd-lower-grid">
              <div className="emd-white-box emd-performance-box">
                <div className="emd-box-header">
                  <h3>Job Performance</h3>
                  <select className="emd-mini-select"><option>Last 30 Days</option></select>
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
                      <Area type="monotone" dataKey="apps" stroke="#22c55e" fillOpacity={0} />
                      <Area type="monotone" dataKey="short" stroke="#f97316" fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="emd-white-box emd-profile-card">
                <h3>Company Profile</h3>
                <div className="emd-circle-wrap">
                  <div className="emd-circle-inner">85%</div>
                </div>
                <p className="profile-text">Complete your profile to get 2x more visibility.</p>
                <button className="emd-blue-btn">Complete Profile</button>
                <div className="emd-quick-actions">
                  <h4>Quick Actions</h4>
                  <button className="emd-outline-btn">Search Candidates</button>
                  <button className="emd-outline-btn">View Reports</button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 2. POST JOB SECTION */}
        {activePage === "postJob" && (
          <div className="emd-white-box post-job-container">
            <div className="form-title-area">
              <h2>Post a New Professional Job</h2>
              <button className="emd-close-form" onClick={() => setActivePage("dashboard")}>✕ Close</button>
            </div>
            <form className="professional-job-form">
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Job Title *</label>
                  <input type="text" placeholder="e.g. Senior Backend Developer" required />
                </div>
                <div className="form-group">
                  <label>Job Category</label>
                  <select><option>IT & Software</option><option>Marketing</option></select>
                </div>
              </div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Job Type</label>
                  <select><option>Full Time</option><option>Remote</option></select>
                </div>
                <div className="form-group">
                  <label>Salary Range</label>
                  <input type="text" placeholder="e.g. ₹10L - ₹15L PA" />
                </div>
                <div className="form-group">
                  <label>Experience</label>
                  <select><option>1-3 Years</option><option>5+ Years</option></select>
                </div>
              </div>
              <div className="form-group">
                <label>Job Description *</label>
                <textarea rows="5" placeholder="Describe the role..."></textarea>
              </div>
              <div className="form-actions">
                <button type="submit" className="emd-orange-btn">Publish Job</button>
                <button type="button" className="emd-outline-btn" onClick={() => setActivePage("dashboard")}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* 3. MANAGE JOBS SECTION */}
        {activePage === "manageJobs" && (
          <div className="emd-manage-jobs-container">
            <div className="emd-section-header">
              <div>
                <h2>Manage Your Postings</h2>
                <p>We currently have a total of  {postedJobs.length} jobs </p>
              </div>
              <button className="emd-orange-btn" onClick={() => setActivePage("postJob")}>+ Post New Job</button>
            </div>

            <div className="emd-job-list">
              {postedJobs.map((job) => (
                <div className="emd-job-card" key={job.id}>
                  <div className="job-card-main">
                    <div className="job-info-left">
                      <div className="job-icon-box">💼</div>
                      <div>
                        <h3>{job.title}</h3>
                        <p>{job.type} • {job.location} • <span className="post-date">{job.date}</span></p>
                      </div>
                    </div>
                    
                    <div className="job-stats-mid">
                      <div className="stat-unit">
                        <span className="stat-num">{job.apps}</span>
                        <span className="stat-label">Applicants</span>
                      </div>
                      <div className="stat-unit">
                        <span className="stat-num">{job.views}</span>
                        <span className="stat-label">Views</span>
                      </div>
                    </div>

                    <div className="job-actions-right">
                      <span className={`status-pill ${job.status.toLowerCase()}`}>{job.status}</span>
                      <div className="action-buttons">
                        <button className="icon-btn edit" title="Edit">✏️</button>
                        <button className="icon-btn delete" title="Delete">🗑️</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. APPLICATIONS SECTION */}
{activePage === "applications" && (
  <div className="emd-applications-container">
    <div className="emd-section-header">
      <div>
        <h2>Recent Applications</h2>
        <p>You have {applications.length} new application</p>
      </div>
      <div className="emd-header-filters">
        <select className="emd-mini-select"><option>All Roles</option></select>
        <select className="emd-mini-select"><option>Newest First</option></select>
      </div>
    </div>

    <div className="emd-app-table-wrapper">
      <table className="emd-app-table">
        <thead>
          <tr>
            <th>Candidate</th>
            <th>Applied Role</th>
            <th>Experience</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>
                <div className="candidate-cell">
                  <span className="candidate-avatar">{app.img}</span>
                  <div className="candidate-info">
                    <span className="candidate-name">{app.name}</span>
                    <button className="view-cv-link">View Resume</button>
                  </div>
                </div>
              </td>
              <td><span className="role-text">{app.role}</span></td>
              <td>{app.exp}</td>
              <td>{app.date}</td>
              <td>
                <span className={`status-tag ${app.status.toLowerCase()}`}>
                  {app.status}
                </span>
              </td>
              <td>
                <div className="app-actions">
                  <button className="app-btn accept" title="Hire">✅</button>
                  <button className="app-btn reject" title="Reject">❌</button>
                  <button className="app-btn chat" title="Message">💬</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

{/* 5. SHORTLISTED SECTION */}
{activePage === "shortlisted" && (
  <div className="emd-shortlisted-container">
    <div className="emd-section-header">
      <div>
        <h2>⭐ Shortlisted Talent</h2>
        <p>You have {shortlistedCandidates.length} top-tier candidates saved.</p>
      </div>
      <div className="emd-header-filters">
        <button className="emd-blue-btn">Export List</button>
      </div>
    </div>

    <div className="shortlisted-grid">
      {shortlistedCandidates.map((can) => (
        <div className="shortlist-card" key={can.id}>
          <div className="card-top">
            <span className="match-badge">{can.match} Match</span>
            <span className="status-label">{can.status}</span>
          </div>
          
          <div className="card-profile">
            <div className="large-avatar">{can.img}</div>
            <h3>{can.name}</h3>
            <p>{can.role}</p>
          </div>

          <div className="card-info-row">
            <span>💼 {can.exp}</span>
            <button className="view-cv-btn">View CV</button>
          </div>

          <div className="skills-tags">
            {can.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>

          <div className="card-actions">
            <button className="schedule-btn">Schedule Interview</button>
            <button className="msg-btn">💬</button>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
{/* Line 160 (Shortlisted block ke bahar) ke baad ye paste karein */}

{/* 6. CANDIDATES SECTION */}
{activePage === "candidates" && (
  <div className="emd-candidates-container">
    {/* Page Header */}
    <div className="emd-section-header">
      <div>
        
        
        <p>You have a total of  {candidates.length} candidate profiles </p>
      </div>
      <button className="emd-blue-btn">Explore New Talent</button>
    </div>

    {/* Search & Filter Bar */}
    <div className="emd-white-box emd-filter-bar">
      <div className="emd-search-input">
        <span className="search-icon">🔍</span>
        <input type="text" placeholder="Search by name, skills, or role..." />
      </div>
      <select><option>Experience</option><option>Fresher</option><option>5+ Years</option></select>
      <select><option>Location</option><option>India</option><option>Global</option></select>
      <select><option>Current Status</option><option>Available</option><option>Employed</option></select>
    </div>

    {/* Candidate Table */}
    <div className="emd-app-table-wrapper">
      <table className="emd-app-table">
        <thead>
          <tr>
            <th>Name & Rating</th>
            <th>Job Role</th>
            <th>Experience</th>
            <th>Location</th>
            <th>Key Skills</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((can) => (
            <tr key={can.id}>
              <td>
                <div className="candidate-cell">
                  <span className="candidate-avatar">{can.img}</span>
                  <div className="candidate-info">
                    <span className="candidate-name">{can.name}</span>
                    <span className="candidate-rating">⭐ {can.rating}</span>
                  </div>
                </div>
              </td>
              <td><span className="role-text">{can.role}</span></td>
              <td>{can.exp}</td>
              <td>{can.location}</td>
              <td>
                <div className="skills-tags">
                  {can.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </td>
              <td>
                <button className="icon-btn" title="View Profile">👤</button>
                <button className="icon-btn shortlisted" title="Shortlist">⭐</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

{activePage === "analytics" && (
  <div className="emd-analytics-container">
    <div className="emd-section-header">
      <div>
        <h2>📉 Performance Analytics</h2>
        <p>Deep dive into your hiring funnel and metrics</p>
      </div>
      <div className="emd-header-filters">
        <select className="emd-mini-select"><option>Year 2026</option></select>
        <button className="emd-blue-btn">Download Report</button>
      </div>
    </div>

    {/* Top Stats - Detailed View */}
    <div className="analytics-stats-row">
      <div className="ana-stat-card">
        <span className="ana-label">Avg. Time to Hire</span>
        <div className="ana-value">12 Days <span className="ana-trend up">↑ 2.4%</span></div>
      </div>
      <div className="ana-stat-card">
        <span className="ana-label">Interview Conversion</span>
        <div className="ana-value">34.2% <span className="ana-trend up">↑ 5.1%</span></div>
      </div>
      <div className="ana-stat-card">
        <span className="ana-label">Offer Acceptance</span>
        <div className="ana-value">88% <span className="ana-trend down">↓ 1.2%</span></div>
      </div>
    </div>

    {/* Main Charts Row */}
    <div className="analytics-charts-grid">
      <div className="emd-white-box ana-main-chart">
        <h3>Application Growth</h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <AreaChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
              <Area type="monotone" dataKey="applications" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="emd-white-box ana-side-stats">
        <h3>Hiring Sources</h3>
        <div className="source-list">
          {sourceData.map((s, i) => (
            <div key={i} className="source-item">
              <div className="source-info">
                <span className="dot" style={{backgroundColor: s.color}}></span>
                <span className="name">{s.name}</span>
              </div>
              <span className="value">{s.value}</span>
              <div className="progress-bar-bg">
                <div className="progress-fill" style={{width: `${(s.value/900)*100}%`, backgroundColor: s.color}}></div>
              </div>
            </div>
          ))}
        </div>
        <div className="ana-quick-tip">
          💡 <strong>Tip:</strong> Direct applications are up by 15% this month.
        </div>
      </div>
    </div>
  </div>
)}
{activePage === "settings" && (
  <div className="emd-settings-container">
    <div className="emd-section-header">
      <div>
        <h2>⚙️ Account Settings</h2>
        <p>Manage your account preferences and company information</p>
      </div>
    </div>

    {/* Settings Navigation Tabs */}
    <div className="settings-tabs">
      <button className={activeSettingTab === "general" ? "active" : ""} onClick={() => setActiveSettingTab("general")}>General</button>
      <button className={activeSettingTab === "company" ? "active" : ""} onClick={() => setActiveSettingTab("company")}>Company Profile</button>
      <button className={activeSettingTab === "billing" ? "active" : ""} onClick={() => setActiveSettingTab("billing")}>Billing & Plans</button>
      <button className={activeSettingTab === "security" ? "active" : ""} onClick={() => setActiveSettingTab("security")}>Security</button>
    </div>

    <div className="emd-white-box settings-content">
      {activeSettingTab === "general" && (
        <div className="settings-form-grid">
          <div className="input-group">
            <label>Admin Name</label>
            <input type="text" defaultValue="Admin SoftMech" />
          </div>
          <div className="input-group">
            <label>Work Email</label>
            <input type="email" defaultValue="hr@softmech.com" />
          </div>
          <div className="input-group">
            <label>Timezone</label>
            <select><option>(GMT+05:30) India Standard Time</option></select>
          </div>
          <div className="input-group">
            <label>Language</label>
            <select><option>English (US)</option><option>Hindi</option></select>
          </div>
        </div>
      )}

      {activeSettingTab === "company" && (
        <div className="company-settings">
          <div className="logo-upload-section">
            <div className="current-logo">SM</div>
            <div className="upload-actions">
              <button className="emd-blue-btn">Change Logo</button>
              <p>JPG or PNG. Max size of 800K</p>
            </div>
          </div>
          <div className="input-group full-width">
            <label>Company Description</label>
            <textarea rows="4" placeholder="Describe your company culture and mission..."></textarea>
          </div>
          <div className="input-group">
            <label>Website URL</label>
            <input type="text" defaultValue="https://softmechsolutions.com" />
          </div>
          <div className="input-group">
            <label>Industry</label>
            <input type="text" defaultValue="IT & Software Services" />
          </div>
        </div>
      )}

      <div className="settings-footer">
        <button className="cancel-btn">Discard Changes</button>
        <button className="emd-blue-btn">Save Preferences</button>
      </div>
      {/* Billing & Plans Tab */}
{activeSettingTab === "billing" && (
  <div className="billing-settings">
    <div className="plan-card active-plan">
      <div className="plan-info">
        <h4>Professional Plan (Active)</h4>
        <p>Your next billing date is April 15, 2026</p>
      </div>
      <button className="emd-outline-btn">Upgrade Plan</button>
    </div>
    <div className="payment-methods">
      <h4>Payment Methods</h4>
      <div className="card-mock">💳 **** **** **** 4242 (Visa) <button className="text-btn">Edit</button></div>
    </div>
  </div>
)}

{/* Security Tab */}
{activeSettingTab === "security" && (
  <div className="security-settings">
    <div className="input-group">
      <label>Current Password</label>
      <input type="password" placeholder="••••••••" />
    </div>
    <div className="input-group">
      <label>New Password</label>
      <input type="password" placeholder="Enter new password" />
    </div>
    <div className="two-factor">
      <div className="flex-between">
        <span>Two-factor Authentication</span>
        <label className="switch">
          <input type="checkbox" />
          <span className="slider round"></span>
        </label>
      </div>
      <p className="sub-text">Add an extra layer of security to your account.</p>
    </div>
  </div>
)}
    </div>
  </div>
)}
      </main>
    </div>
  );
}



