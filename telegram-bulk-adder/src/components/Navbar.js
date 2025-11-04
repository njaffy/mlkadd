import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => (
  <nav style={{ background: "#1a1a1a", padding: "10px", color: "#00f0ff" }}>
    <Link to="/" style={{ margin: "0 10px", color: "#00f0ff" }}>Home</Link>
    <Link to="/features" style={{ margin: "0 10px", color: "#00f0ff" }}>Features</Link>
    <Link to="/pricing" style={{ margin: "0 10px", color: "#00f0ff" }}>Pricing</Link>
    <Link to="/contact" style={{ margin: "0 10px", color: "#00f0ff" }}>Contact Us</Link>
  </nav>
);
export default Navbar;