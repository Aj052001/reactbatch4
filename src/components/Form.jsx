import React, { useState } from "react";
import { helper } from "../context/ContextApi";

export default function Form() {

  const { setFruits } = helper();

  const [fruit, setFruit] = useState("");

  const handleChange = (e) => {
    setFruit(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (fruit.trim() === "") return;

    setFruits((prev) => [...prev, fruit]);

    setFruit("");
  };

  return (
    <div style={styles.container}>

      <form style={styles.form} onSubmit={handleSubmit}>

        <h1 style={styles.heading}>Add Fruits</h1>

        <input
          type="text"
          placeholder="Enter fruit name"
          onChange={handleChange}
          value={fruit}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Add Fruit
        </button>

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
    backgroundColor: "#f3f4f6",
    padding: "20px",
  },

  form: {
    width: "100%",
    maxWidth: "450px",
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  heading: {
    textAlign: "center",
    color: "#111827",
    fontSize: "32px",
  },

  input: {
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
  },

  button: {
    padding: "14px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
};