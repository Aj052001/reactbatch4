import React from "react";

export default function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#111827",
      color: "#ffffff",
      padding: "40px 20px",
      marginTop: "50px",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
    },

    logo: {
      fontSize: "28px",
      fontWeight: "bold",
      marginBottom: "15px",
    },

    text: {
      color: "#d1d5db",
      lineHeight: "1.7",
      fontSize: "15px",
    },

    heading: {
      fontSize: "20px",
      marginBottom: "15px",
    },

    links: {
      listStyle: "none",
      padding: "0",
    },

    linkItem: {
      marginBottom: "10px",
    },

    link: {
      color: "#d1d5db",
      textDecoration: "none",
      transition: "0.3s",
    },

    socialContainer: {
      display: "flex",
      gap: "15px",
      marginTop: "15px",
    },

    socialIcon: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      backgroundColor: "#1f2937",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      fontSize: "18px",
    },

    bottom: {
      borderTop: "1px solid #374151",
      marginTop: "30px",
      paddingTop: "20px",
      textAlign: "center",
      color: "#9ca3af",
      fontSize: "14px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Company Info */}
        <div>
          <h2 style={styles.logo}>MyWebsite</h2>
          <p style={styles.text}>
            We create modern and responsive web applications using React JS
            and latest technologies.
          </p>

          <div style={styles.socialContainer}>
            <div style={styles.socialIcon}>F</div>
            <div style={styles.socialIcon}>I</div>
            <div style={styles.socialIcon}>T</div>
            <div style={styles.socialIcon}>L</div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={styles.heading}>Quick Links</h3>

          <ul style={styles.links}>
            <li style={styles.linkItem}>
              <a href="/" style={styles.link}>
                Home
              </a>
            </li>

            <li style={styles.linkItem}>
              <a href="/" style={styles.link}>
                About
              </a>
            </li>

            <li style={styles.linkItem}>
              <a href="/" style={styles.link}>
                Services
              </a>
            </li>

            <li style={styles.linkItem}>
              <a href="/" style={styles.link}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 style={styles.heading}>Services</h3>

          <ul style={styles.links}>
            <li style={styles.linkItem}>Web Development</li>
            <li style={styles.linkItem}>React Development</li>
            <li style={styles.linkItem}>UI/UX Design</li>
            <li style={styles.linkItem}>API Integration</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 style={styles.heading}>Contact</h3>

          <p style={styles.text}>📍 Jaipur, Rajasthan</p>
          <p style={styles.text}>📧 support@example.com</p>
          <p style={styles.text}>📞 +91 9876543210</p>
        </div>
      </div>

      {/* Bottom */}
      <div style={styles.bottom}>
        © 2026 MyWebsite. All Rights Reserved.
      </div>
    </footer>
  );
}