import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>AquaAgriLink</h1>
      <nav>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/marketplace" style={linkStyle}>
          Marketplace
        </Link>
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>
        <Link to="/login" style={linkStyle}>
          Login
        </Link>
        <Link to="/signup" style={linkStyle}>
          Sign Up
        </Link>
      </nav>
    </header>
  );
}

const headerStyle = {
  backgroundColor: "#4caf50",
  color: "white",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

const titleStyle = {
  margin: 0,
  fontSize: "24px",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  marginLeft: "20px",
  fontWeight: "500",
};
