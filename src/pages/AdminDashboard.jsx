import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const adminData = JSON.parse(localStorage.getItem("adminData"));

  const [activePage, setActivePage] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([]);
  const [employers, setEmployers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});

  const [stats, setStats] = useState({
  users: 0,
  employers: 0,
  jobs: 0,
  applications: 0,
  subscriptions: 0
});


  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
   if (!token) {
  navigate("/admin-login");
  return;
}
    fetchDashboardData(token);
  }, []);

  /* ================= FETCH DATA ================= */
  const fetchDashboardData = async (token) => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) {
        setLoading(false);
        return;
      }

      const data = await res.json();
      // 🔥 Fetch Site Settings
const settingsRes = await fetch(
  "http://localhost:5000/api/admin/settings",
  {
    headers: { Authorization: `Bearer ${token}` }
  }
);

const settingsData = await settingsRes.json();
setSiteSettings(settingsData);

      setUsers(data.users || []);
      setEmployers(data.employers || []);
      setJobs(data.jobs || []);
      setApplications(data.applications || []);
      setSubscriptions(data.subscriptions || []);
      

     setStats({
  users: data.stats?.totalUsers || 0,
  employers: data.stats?.totalEmployers || 0,
  jobs: data.stats?.totalJobs || 0,
  applications: data.stats?.totalApplications || 0,
  subscriptions: data.stats?.totalSubscriptions || 0
});

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };
  

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/admin-login");
  };

  /* ================= DELETE USER ================= */
  const handleDeleteUser = async (id) => {
    const token = localStorage.getItem("adminToken");

    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (!res.ok) {
        alert("Delete failed");
        return;
      }

      fetchDashboardData(token);
    } catch (error) {
      console.error(error);
    }
  };

 /* ================= BLOCK / UNBLOCK ================= */
   const handleStatusChange = async (id) => {
  const token = localStorage.getItem("adminToken");

  let endpoint = "";

  if (activePage === "users") {
    endpoint = `/api/admin/users/${id}/toggle-status`;
  } 
  else if (activePage === "employers") {
    endpoint = `/api/admin/employers/${id}/toggle-status`;
  } 
  else if (activePage === "jobs") {
    endpoint = `/api/admin/jobs/${id}/toggle-status`;
  }

  try {
    const res = await fetch(
      `http://localhost:5000${endpoint}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!res.ok) {
      alert("Status update failed");
      return;
    }

    fetchDashboardData(token);

  } catch (error) {
    console.error(error);
  }
};
const handleUpdateSettings = async () => {
  const token = localStorage.getItem("adminToken");

  try {
    const res = await fetch(
      "http://localhost:5000/api/admin/settings",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(siteSettings)
      }
    );

    if (!res.ok) {
      alert("Update failed");
      return;
    }

    alert("Settings updated successfully ✅");
    fetchDashboardData(token);

  } catch (error) {
    console.error(error);
  }
};
  /* ================= FILTER ================= */
  const filterData = (data) => {
  if (!search) return data;

  return data.filter(item => {
    // Users & Employers
    if (item.name || item.email) {
      return (
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.email?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Jobs
    if (item.title) {
      return (
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.location?.toLowerCase().includes(search.toLowerCase())
      );
    }

    return true;
  });
};


  return (
    <div className="admin-layout">
      <AdminSidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="admin-main">

        {/* HEADER */}
        <div className="admin-header">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back, {adminData?.name || "Admin"}</p>
          </div>

          <div className="admin-header-right">
            <button
              onClick={() =>
                fetchDashboardData(
                  localStorage.getItem("adminToken")
                )
              }
            >
              Refresh
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {/* DASHBOARD CARDS */}
{activePage === "dashboard" && (
  <>
    <div className="stats-grid">
      <StatCard title="Users" value={stats.users} />
      <StatCard title="Employers" value={stats.employers} />
      <StatCard title="Jobs" value={stats.jobs} />
      <StatCard title="Applications" value={stats.applications} />
      <StatCard title="Subscriptions" value={stats.subscriptions} />
    </div>

    
    
  </>
)}

        
        {/* TABLE SECTION */}
{["users","employers","jobs","applications","subscriptions"].includes(activePage) && (
  <>
    <div className="table-top">
      <input
        placeholder="Search..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />
    </div>

    <DataTable
      title={activePage}
      data={filterData(
        activePage==="users"?users:
        activePage==="employers"?employers:
        activePage==="jobs"?jobs:
        activePage==="applications"?applications:
        subscriptions
      )}
      onDelete={handleDeleteUser}
      onStatusChange={handleStatusChange}
      navigate={navigate}
    />
  </>
)}

{/* SETTINGS PAGE (SEPARATE) */}

{activePage === "settings" && (
  <div className="settings-page">
    <div className="settings-card">
      <h3>Website Settings</h3>

      <div className="form-group">
        <label>Site Name</label>
        <input
          type="text"
          value={siteSettings.siteName || ""}
          onChange={(e) =>
            setSiteSettings({
              ...siteSettings,
              siteName: e.target.value
            })
          }
        />
      </div>

      <div className="form-group">
        <label>Support Email</label>
        <input
          type="email"
          value={siteSettings.supportEmail || ""}
          onChange={(e) =>
            setSiteSettings({
              ...siteSettings,
              supportEmail: e.target.value
            })
          }
        />
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={siteSettings.maintenanceMode || false}
            onChange={(e) =>
              setSiteSettings({
                ...siteSettings,
                maintenanceMode: e.target.checked
              })
            }
          />
          Enable Maintenance Mode
        </label>
      </div>

      <button
        className="save-btn"
        onClick={handleUpdateSettings}
      >
        Save Changes
      </button>
    </div>
  </div>
)}
      </main>
    </div>
  );
}

/* ================= STAT CARD ================= */

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

/* ================= DATA TABLE ================= */

function DataTable({ title, data, onDelete, onStatusChange, navigate }) {
  return (
    <div className="table-card">
      <h3 style={{ textTransform: "capitalize" }}>{title}</h3>

      {data.length === 0 ? (
        <p>No data found</p>
      ) : (
        <div className="table-wrapper">
          <table>
           <thead>
  <tr>
    {title === "jobs" ? (
      <>
        <th>Title</th>
        <th>Location</th>
        <th>Salary</th>
        <th>Status</th>
        <th>Action</th>
      </>
    ) : title === "applications" ? (
      <>
        <th>Candidate</th>
        <th>Email</th>
        <th>Job</th>
        <th>Location</th>
        <th>Status</th>
        <th>Action</th>
      </>

      ) : title === "subscriptions" ? (
  <>
    <th>User</th>
    <th>Email</th>
    <th>Role</th>
    <th>Plan</th>
    <th>Limit</th>
    <th>Status</th>
    <th>Action</th>
  </>
    ) :  (
      <>
      
      
      
        <th>Name</th>
        <th>Email</th>
        <th>Status</th>
        <th>Action</th>
      </>
      
      
      
    ) }
  </tr>
  
</thead>
            <tbody>
  {data.map((item, index) => (
    <tr key={item._id || index}>

      {title === "jobs" ? (
        <>
          <td>{item.title}</td>
          <td>{item.location}</td>
          <td>
            ₹{item.salaryMin} - ₹{item.salaryMax}
          </td>
        </>
      ) : title === "applications" ? (
        <>
          <td>{item.user?.name}</td>
          <td>{item.user?.email}</td>
          <td>{item.job?.title}</td>
          <td>{item.job?.location}</td>
        </>
        ) : title === "subscriptions" ? (
  <>
    <td>{item.user?.name || "N/A"}</td>
    <td>{item.user?.email || "N/A"}</td>
    <td>{item.role}</td>
    <td>{item.plan}</td>
    <td>{item.limit}</td>
  </>
      ) : (
        <>
          <td>{item.name}</td>
          <td>{item.email}</td>
        </>
      )}

      <td>
        <span
          className={`badge ${
            item.status === "blocked"
              ? "badge-blocked"
              : "badge-active"
          }`}
        >
          {item.status}
        </span>
      </td>

      <td>
        <div className="action-buttons">
          <button
            className="btn-view"
            onClick={() =>
              navigate(`/admin/${title}/${item._id}`)
            }
          >
            View
          </button>

          {title !== "applications" && title !== "subscriptions" && (
            <button
              className="btn-status"
              onClick={() => onStatusChange(item._id)}
            >
              {item.status === "active"
                ? "Block"
                : "Unblock"}
            </button>
          )}

          <button
            className="btn-delete"
            onClick={() => onDelete(item._id)}
          >
            Delete
          </button>
          
        </div>
      </td>

    </tr>
  ))}
</tbody>
          </table>
        </div>
      )}
    </div>
  );
}



