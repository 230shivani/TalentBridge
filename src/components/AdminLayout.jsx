import { Navigate } from "react-router-dom";

export default function AdminLayout({ children }) {
  const isAdmin = localStorage.getItem("adminAuth");

  if (!isAdmin) {
    return <Navigate to="/admin-login" />;
  }

  return <>{children}</>;
}
