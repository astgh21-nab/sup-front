import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "white" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Tickets</Link>
      <Link to="/projects" style={{ color: "white", marginRight: "10px" }}>Projects</Link>
      <Link to="/admin" style={{ color: "white", marginRight: "10px" }}>Admin</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
    </nav>
  );
}

export default Navbar;
