import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaTicketAlt, FaProjectDiagram } from "react-icons/fa";

function Sidebar() {
  const location = useLocation(); // current URL

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ width: "220px", background: "#0B3D91", color: "#fff" }}>
      <h3 style={{ textAlign: "center", padding: "20px" }}>ASNADA</h3>

      <Link to="/dashboard" style={menu(isActive("/dashboard"))}>
        <FaHome /> Dashboard
      </Link>

      <Link to="/tickets" style={menu(isActive("/tickets"))}>
        <FaTicketAlt /> Tickets
      </Link>

      <Link to="/projects" style={menu(isActive("/projects"))}>
        <FaProjectDiagram /> Projects
      </Link>
    </div>
  );
}

const menu = (active) => ({
  padding: "12px 20px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
  background: active ? "#1E4DB7" : "transparent",
  textDecoration: "none",
  color: "#fff",
});

export default Sidebar;
