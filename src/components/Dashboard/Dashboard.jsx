import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://localhost:5000/api/user/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [navigate]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: 30 }}>
      <h2>Welcome {user.name} 👋</h2>
      <p>Email: {user.email}</p>
      <p>This is your dashboard</p>
    </div>
  );
};

export default Dashboard;
