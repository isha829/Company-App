import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        ⚡ Semicon Technologies
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/category">Categories</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* BOOTSTRAP SEARCH */}
      <div className="search-box">
        <div className="input-group">
          
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search products..."
          />

          <span className="input-group-text search-icon">
           <i class="bi bi-search"></i>
          </span>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;