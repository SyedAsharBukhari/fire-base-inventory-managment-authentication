import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import auth from "../config/firebase";

const Signup = () => {
  const [data, setdata] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // handle change
  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // basic validation
    if (!data.username || !data.email || !data.password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      // signup user
      const res = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = res.user;

      // set display name
      await updateProfile(user, {
        displayName: data.username,
      });

      console.log("User created", user);
      alert("Signup Successful!");
console.log("ASDFASDF",auth.currentUser.displayName);

      // reset form
      setdata({
        username: "",
        email: "",
        password: "",
      });

    } catch (error) {
      console.log("Sign up error:", error);
      setError(error.message);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="text"
          placeholder="Username"
          name="username"
          value={data.username}
          onChange={handleChange}
          style={styles.input}
        />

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
          {loading ? "Creating..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Signup;

// Basic inline styles for demo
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
