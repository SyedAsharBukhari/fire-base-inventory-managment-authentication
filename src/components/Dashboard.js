import React from "react";
import { signOut } from "firebase/auth";
import auth from "../config/firebase";
import { Link } from "react-router-dom";

const Dashboard = ({ children }) => {
  const handleLogout = () => {
    signOut(auth)
      .then(() => console.log("User logged out"))
      .catch((err) => console.log(err));
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>Dashboard</h2>
        <nav style={styles.nav}>
          <Link to="/dashboard" style={styles.link}>Home</Link>
          <Link to="/dashboard/add" style={styles.link}>Add Item</Link>
          <Link to="/dashboard/view" style={styles.link}>View Items</Link>
        </nav>
        <button onClick={handleLogout} style={styles.logout}>Sign Out</button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {children} {/* Ye dashboard ke content ko show karega */}
      </div>
    </div>
  );
};

export default Dashboard;

// Basic styles
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
  },
  sidebar: {
    width: "220px",
    background: "#111",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },
  logout: {
    marginTop: "auto",
    padding: "10px",
    background: "red",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    borderRadius: "6px",
  },
  content: {
    flex: 1,
    padding: "20px",
    background: "#f5f5f5",
  },
};
