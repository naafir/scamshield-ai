import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="brand">ScamShield AI</h2>

      <div className="nav-links">
        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/login" className="nav-link">
          Login
        </Link>

        <Link to="/register" className="nav-link">
          Register
        </Link>
      </div>
    </nav>
  );
}
