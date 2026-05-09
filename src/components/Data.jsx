import React from "react";
import { helper } from "../context/ContextApi";

export default function Data() {

  const { fruits } = helper();

  return (
    <div style={styles.container}>
      
      <h1 style={styles.heading}>Fruit List</h1>

      <div style={styles.cardContainer}>
        {
          fruits.map((item, index) => {
            return (
              <div key={index} style={styles.card}>
                <h2 style={styles.cardText}>{item}</h2>
              </div>
            );
          })
        }
      </div>

    </div>
  );
}

const styles = {

  container: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    padding: "40px 20px",
  },

  heading: {
    textAlign: "center",
    fontSize: "40px",
    marginBottom: "40px",
    color: "#111827",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    transition: "0.3s",
    cursor: "pointer",
  },

  cardText: {
    color: "#2563eb",
    fontSize: "24px",
    fontWeight: "bold",
  },
};