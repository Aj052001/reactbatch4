import React, { useState } from "react";
import { helper } from "../context/ContextApi";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const {user,setUser} = helper()


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 
  const navigate = useNavigate()


  const handleChange = (e) => {
    
    
    const {name,value} = e.target

    setUser((prev)=>{      return {
        ...prev,
        [name]:value
      }
    })
   
  } 







 

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(user);

    navigate("/")
  };

  return (
    <div style={styles.container}>

      <form style={styles.form}  onSubmit={handleSubmit}>

        <h1 style={styles.heading}>Login</h1>

        <p style={styles.subHeading}>
          Welcome back! Please login to your account.
        </p>

         {/* Name */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            // value={formData.name}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

         {/* Email */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            // value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>


        {/* Password */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            // value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

    

        {/* Button */}
        <button type="submit" style={styles.button}>
          Login
        </button>

        {/* Footer Text */}
        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <span style={styles.signup}>Sign Up</span>
        </p>

      </form>

    </div>
  );
}

const styles = {

  container: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(to right, #111827, #1e3a8a, #2563eb)",
    padding: "20px",
  },

  form: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  heading: {
    textAlign: "center",
    fontSize: "38px",
    color: "#111827",
  },

  subHeading: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "10px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "15px",
    color: "#374151",
    fontWeight: "600",
  },

  input: {
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    fontSize: "16px",
    outline: "none",
  },

  button: {
    padding: "14px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },

  footerText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: "10px",
  },

  signup: {
    color: "#2563eb",
    fontWeight: "bold",
    cursor: "pointer",
  },
};