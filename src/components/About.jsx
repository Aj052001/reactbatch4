import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function About() {
  const styles = {
    page: {
      backgroundColor: "#f9fafb",
      minHeight: "100vh",
    },

    hero: {
      width: "100%",
      minHeight: "50vh",
      background:
        "linear-gradient(to right, #111827, #1e3a8a, #2563eb)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      textAlign: "center",
      padding: "40px 20px",
    },

    heroTitle: {
      fontSize: "55px",
      fontWeight: "bold",
      marginBottom: "20px",
    },

    heroText: {
      fontSize: "18px",
      maxWidth: "700px",
      color: "#d1d5db",
      lineHeight: "1.8",
    },

    section: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 20px",
      display: "flex",
      gap: "50px",
      flexWrap: "wrap",
      alignItems: "center",
    },

    left: {
      flex: "1",
      minWidth: "300px",
    },

    imageBox: {
      width: "100%",
      height: "400px",
      background:
        "linear-gradient(to right, #3b82f6, #1d4ed8)",
      borderRadius: "20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      fontSize: "40px",
      fontWeight: "bold",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    },

    right: {
      flex: "1",
      minWidth: "300px",
    },

    title: {
      fontSize: "40px",
      color: "#111827",
      marginBottom: "20px",
    },

    text: {
      fontSize: "17px",
      color: "#6b7280",
      lineHeight: "1.9",
      marginBottom: "20px",
    },

    statsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "20px",
      marginTop: "40px",
    },

    statCard: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
    },

    statNumber: {
      fontSize: "35px",
      fontWeight: "bold",
      color: "#2563eb",
      marginBottom: "10px",
    },

    statText: {
      color: "#6b7280",
      fontSize: "16px",
    },

    teamSection: {
      padding: "80px 20px",
      backgroundColor: "#ffffff",
    },

    sectionTitle: {
      textAlign: "center",
      fontSize: "42px",
      marginBottom: "50px",
      color: "#111827",
    },

    teamGrid: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
    },

    teamCard: {
      backgroundColor: "#f9fafb",
      borderRadius: "20px",
      padding: "30px",
      textAlign: "center",
      boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
    },

    avatar: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      backgroundColor: "#2563eb",
      margin: "0 auto 20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      fontSize: "35px",
      fontWeight: "bold",
    },

    teamName: {
      fontSize: "24px",
      marginBottom: "10px",
      color: "#111827",
    },

    teamRole: {
      color: "#2563eb",
      marginBottom: "15px",
      fontWeight: "bold",
    },

    teamText: {
      color: "#6b7280",
      lineHeight: "1.7",
    },
  };

  return (
    <div style={styles.page}>
    
      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>About Us</h1>

        <p style={styles.heroText}>
          We build modern, scalable and high-performance web applications
          using React JS and latest technologies.
        </p>
      </section>

      {/* About Content */}
      <section style={styles.section}>
        <div style={styles.left}>
          <div style={styles.imageBox}>About Company</div>
        </div>

        <div style={styles.right}>
          <h2 style={styles.title}>Who We Are</h2>

          <p style={styles.text}>
            We are a passionate team of developers and designers focused
            on creating beautiful and modern web applications. Our goal
            is to deliver fast, scalable and user-friendly solutions.
          </p>

          <p style={styles.text}>
            Using React JS and modern frontend technologies, we create
            responsive applications that provide the best experience on
            all devices.
          </p>

          {/* Stats */}
          <div style={styles.statsContainer}>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>150+</h3>
              <p style={styles.statText}>Projects Completed</p>
            </div>

            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>100+</h3>
              <p style={styles.statText}>Happy Clients</p>
            </div>

            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>5+</h3>
              <p style={styles.statText}>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={styles.teamSection}>
        <h2 style={styles.sectionTitle}>Our Team</h2>

        <div style={styles.teamGrid}>
          <div style={styles.teamCard}>
            <div style={styles.avatar}>A</div>

            <h3 style={styles.teamName}>Ajay Singh</h3>

            <p style={styles.teamRole}>Frontend Developer</p>

            <p style={styles.teamText}>
              Expert in React JS, responsive UI and modern frontend design.
            </p>
          </div>

          <div style={styles.teamCard}>
            <div style={styles.avatar}>R</div>

            <h3 style={styles.teamName}>Rahul Sharma</h3>

            <p style={styles.teamRole}>Backend Developer</p>

            <p style={styles.teamText}>
              Skilled in Node.js, APIs and scalable backend architecture.
            </p>
          </div>

          <div style={styles.teamCard}>
            <div style={styles.avatar}>P</div>

            <h3 style={styles.teamName}>Priya Verma</h3>

            <p style={styles.teamRole}>UI/UX Designer</p>

            <p style={styles.teamText}>
              Creates clean, modern and user-friendly interface designs.
            </p>
          </div>
        </div>
      </section>

     
    </div>
  );
}