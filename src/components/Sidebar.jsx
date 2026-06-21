import { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          top: "10px",
          left: "10px",
          zIndex: 1000,
          background: "#00e5ff",
          border: "none",
          borderRadius: "8px",
          padding: "10px 15px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
        className="sidebar-toggle"
        aria-label="Toggle sidebar"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      <div
        style={{
          width: "250px",
          background: "#111827",
          minHeight: "100vh",
          padding: "30px",
          position: "fixed",
          left: isOpen ? "0" : "-250px",
          transition: "left 0.3s ease",
          zIndex: 999,
        }}
        className="sidebar"
      >
        <h2 style={{ color: "#00e5ff", marginBottom: "40px" }}>
          ScamShield AI
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Link to="/dashboard" style={linkStyle} onClick={() => setIsOpen(false)}>
            Dashboard
          </Link>

          <Link to="/analyzer" style={linkStyle} onClick={() => setIsOpen(false)}>
            Analyzer
          </Link>

          <Link to="/history" style={linkStyle} onClick={() => setIsOpen(false)}>
            History
          </Link>

          <Link to="/profile" style={linkStyle} onClick={() => setIsOpen(false)}>
            Profile
          </Link>
        </div>
      </div>
    </>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};
