import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg spa-navbar sticky-top">
      <div className="container">

        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          YUAN
          <small> SPA</small>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">

            <li className="nav-item">
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/treatments" className="nav-link" onClick={closeMenu}>
                Treatments
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                About Us
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/reserve"
                className="btn-spa"
                onClick={closeMenu}
              >
                Book a Session
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;