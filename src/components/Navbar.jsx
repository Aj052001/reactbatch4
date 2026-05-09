import React, { useState } from "react";
import { Link } from "react-router-dom";
import { helper } from "../context/ContextApi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const {user} = helper()
  console.log(user.email);

  const styles = {
    navbar: {
      width: "100%",
      height: "70px",
      backgroundColor: "#111827",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 40px",
      position: "sticky",
      top: "0",
      zIndex: "1000",
    },

    logo: {
      color: "#fff",
      fontSize: "28px",
      fontWeight: "bold",
      cursor: "pointer",
    },

    navLinks: {
      display: menuOpen ? "flex" : "flex",
      gap: "30px",
      listStyle: "none",
      alignItems: "center",
    },

    navItem: {
      color: "#fff",
      textDecoration: "none",
      fontSize: "17px",
      transition: "0.3s",
    },

    button: {
      padding: "10px 20px",
      backgroundColor: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "15px",
    },

    menuIcon: {
      display: "none",
      color: "#fff",
      fontSize: "28px",
      cursor: "pointer",
    },
  };

  return (
    <>
      <nav style={styles.navbar}>
        {/* Logo */}
        <div style={styles.logo}>MyLogo</div>

        {/* Navigation Links */}
        <ul
          style={{
            ...styles.navLinks,
            ...(window.innerWidth <= 768
              ? {
                  position: "absolute",
                  top: "70px",
                  left: "0",
                  width: "100%",
                  backgroundColor: "#111827",
                  flexDirection: "column",
                  padding: menuOpen ? "20px 0" : "0",
                  display: menuOpen ? "flex" : "none",
                }
              : {}),
          }}
        >
          <li>
            <Link to="/" style={styles.navItem}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/about" style={styles.navItem}>
              About
            </Link>
          </li>

          <li>
            <Link to="/Data" style={styles.navItem}>
              Data
            </Link>
          </li>

          <li>
            <Link to="/Form" style={styles.navItem}>
              Form            </Link>
          </li>
        </ul>

        {/* Button */}
        { user.email ?  (<button style={styles.button}>
            <Link to="/Login" style={styles.navItem}>
              Logout
            </Link>
          </button> ) :  (<button style={styles.button}>
            <Link to="/Login" style={styles.navItem}>
              Login
            </Link>
          </button> )}  
        

       
      </nav>
    </>
  );
}