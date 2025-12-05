import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../config/firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setdata] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // handle change
  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };


  const navigate = useNavigate();

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!data.email || !data.password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      console.log("User Logged In:", res.user);
      alert("Login Successful!");
navigate("/dashboard");
      // Clear fields
      setdata({
        email: "",
        password: "",
      });

    } catch (error) {
      console.log("Login error:", error);
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={data.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={data.password}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Logging In..." : "Login"}
        </button>

      </form>
    </div>
  );
};

export default Login;

// same styles used in signup
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "50px",
  },
  card: {
    width: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px #ddd",
    background: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    outline: "none",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "black",
    color: "#fff",
    fontWeight: "bold",
  },
  error: {
    background: "#ffd4d4",
    color: "#ff0000",
    padding: "8px",
    borderRadius: "6px",
    fontSize: "14px",
    textAlign: "center",
  },
};
