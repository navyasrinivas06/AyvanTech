import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);


  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (

    <header className="site-navbar">

      <div className="navbar-container">


        {/* =================================
            LOGO
        ================================= */}

        <Link
  to="/"
  className="navbar-logo"
  onClick={closeMenu}
>
  <img
    src="/ayvan-tech-logo.png"
    alt="Ayvan Tech"
    className="navbar-logo-image"
  />
</Link>


        {/* =================================
            DESKTOP NAVIGATION
        ================================= */}

        <nav className="desktop-navigation">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>


          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>


          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Services
          </NavLink>


          <NavLink
            to="/recruitai"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            RecruitAI
          </NavLink>


          <NavLink
            to="/careers"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Careers
          </NavLink>


          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>

        </nav>


        {/* =================================
            DESKTOP CTA
        ================================= */}

        <Link
          to="/contact"
          className="navbar-demo-button"
        >
          Request a Demo →
        </Link>


        {/* =================================
            MOBILE MENU BUTTON
        ================================= */}

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >

          <span></span>
          <span></span>
          <span></span>

        </button>


      </div>


      {/* =================================
          MOBILE NAVIGATION
      ================================= */}

      <div
        className={
          menuOpen
            ? "mobile-navigation open"
            : "mobile-navigation"
        }
      >

        <NavLink
          to="/"
          onClick={closeMenu}
        >
          Home
        </NavLink>


        <NavLink
          to="/about"
          onClick={closeMenu}
        >
          About
        </NavLink>


        <NavLink
          to="/services"
          onClick={closeMenu}
        >
          Services
        </NavLink>


        <NavLink
          to="/recruitai"
          onClick={closeMenu}
        >
          RecruitAI
        </NavLink>


        <NavLink
          to="/careers"
          onClick={closeMenu}
        >
          Careers
        </NavLink>


        <NavLink
          to="/contact"
          onClick={closeMenu}
        >
          Contact
        </NavLink>


        <Link
          to="/contact"
          className="mobile-demo-button"
          onClick={closeMenu}
        >
          Request a Demo →
        </Link>

      </div>

    </header>

  );

}