import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AdminUserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await res.json();
      setUser(data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>User Details</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Status:</b> {user.status}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Created:</b> {new Date(user.createdAt).toLocaleString()}</p>
    </div>
  );
}