import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Home() {
  const styles = {
    heroSection: {
      width: "100%",
      minHeight: "90vh",
      background:
        "linear-gradient(to right, #111827, #1e3a8a, #2563eb)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      padding: "40px 20px",
      flexWrap: "wrap",
    },

    left: {
      flex: "1",
      minWidth: "300px",
      padding: "20px",
    },

    heading: {
      fontSize: "55px",
      fontWeight: "bold",
      marginBottom: "20px",
      lineHeight: "1.2",
    },

    highlight: {
      color: "#60a5fa",
    },

    text: {
      fontSize: "18px",
      color: "#d1d5db",
      lineHeight: "1.8",
      marginBottom: "30px",
      maxWidth: "600px",
    },

    buttonContainer: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
    },

    primaryBtn: {
      padding: "14px 30px",
      backgroundColor: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
    },

    secondaryBtn: {
      padding: "14px 30px",
      backgroundColor: "transparent",
      color: "#fff",
      border: "2px solid #fff",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
    },

    right: {
      flex: "1",
      minWidth: "300px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },

    card: {
      width: "350px",
      height: "350px",
      backgroundColor: "rgba(255,255,255,0.1)",
      borderRadius: "20px",
      backdropFilter: "blur(10px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "30px",
      fontWeight: "bold",
      border: "1px solid rgba(255,255,255,0.2)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    },

    featureSection: {
      padding: "80px 20px",
      backgroundColor: "#f9fafb",
    },

    sectionTitle: {
      textAlign: "center",
      fontSize: "40px",
      marginBottom: "50px",
      color: "#111827",
    },

    featureGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
    },

    featureCard: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      textAlign: "center",
    },

    featureIcon: {
      fontSize: "50px",
      marginBottom: "20px",
    },

    featureTitle: {
      fontSize: "24px",
      marginBottom: "15px",
      color: "#111827",
    },

    featureText: {
      color: "#6b7280",
      lineHeight: "1.7",
    },
  };

  return (
    <>
    

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.left}>
          <h1 style={styles.heading}>
            Build Modern <span style={styles.highlight}>React Websites</span>
          </h1>

          <p style={styles.text}>
            Create beautiful, fast and responsive web applications using
            React JS and modern UI design.
          </p>

          <div style={styles.buttonContainer}>
            <button style={styles.primaryBtn}>Get Started</button>
            <button style={styles.secondaryBtn}>Learn More</button>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.card}>React App</div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.featureSection}>
        <h2 style={styles.sectionTitle}>Our Features</h2>

        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⚡</div>
            <h3 style={styles.featureTitle}>Fast Performance</h3>
            <p style={styles.featureText}>
              Optimized React applications with smooth and fast user experience.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📱</div>
            <h3 style={styles.featureTitle}>Responsive Design</h3>
            <p style={styles.featureText}>
              Fully responsive layouts that work perfectly on all devices.
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎨</div>
            <h3 style={styles.featureTitle}>Modern UI</h3>
            <p style={styles.featureText}>
              Beautiful and clean interface with modern design principles.
            </p>
          </div>
        </div>
      </section>

   
    </>
  );
}