import { useNavigate } from "react-router-dom";

export default function AdminSidebar({ activePage, setActivePage }) {
  const navigate = useNavigate();

  const menu = [
    "dashboard",
    "users",
    "employers",
    "jobs",
    "applications",
    "subscriptions",
    "settings",
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("adminAuth");
    navigate("/admin-login");
  };

  return (
    <aside className="dashboard-sidebar">
      
      {/* ===== Admin Branding ===== */}
      <div className="admin-brand">
        <div className="admin-badge">A</div>

        <div className="admin-brand-text">
          <h4>SoftMech</h4>
          <span>Admin Panel</span>
        </div>
      </div>

      {/* ===== Menu ===== */}
      <ul className="sidebar-menu">
        {menu.map((item) => (
          <li
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
        ))}

        {/* Logout */}
        <li className="logout" onClick={handleLogout}>
          Logout
        </li>
      </ul>
    </aside>
  );
}
