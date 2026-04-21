import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">Akshitha Portfolio</h2>

        <div className="nav-links">
          <NavLink to="/" className="link">Home</NavLink>
          <NavLink to="/projects" className="link">Projects</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;