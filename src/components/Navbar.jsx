import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"; // only if inside src/assets

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <img src={logo} alt="logo" className="logo-img" />
        <h2 className="logo-text">Journey Junction</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Welcome</Link>
        <Link to="/home">Home</Link>
        <Link to="/support">Support</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="signup-link">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;