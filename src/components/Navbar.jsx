import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, openCart } = useCart();
  const { isLight, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    `nav-link${isActive ? " active" : ""}`;

  const retroClass = ({ isActive }) =>
    `nav-link retro-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar" id="navbar">
      <div className="container nav-inner">
        <div className="nav-logo">
          <Link to="/" aria-label="NEXTECH home">
            <span className="title1">
              NEX<span className="title2">TECH</span>
            </span>
          </Link>
        </div>

        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/pcs" className={linkClass}>
            PCs &amp; Laptops
          </NavLink>
          <NavLink to="/components" className={linkClass}>
            Components
          </NavLink>
          <NavLink to="/accessories" className={linkClass}>
            Accessories
          </NavLink>
          <NavLink to="/retro" className={retroClass}>
            Retro Zone
          </NavLink>
        </div>

        <div className="nav-icons">
          <button
            className="nav-icon search-btn"
            aria-label="Search products"
            onClick={() => {
              setMenuOpen(false);
              onSearch();
            }}
          >
            <i className="fa-solid fa-search" />
          </button>
          <button
            className="nav-icon cart-btn"
            aria-label={`Open cart, ${cartCount} items`}
            onClick={openCart}
          >
            <i className="fa-solid fa-shopping-cart" />
            <span className="cart-count">{cartCount}</span>
          </button>
          <button
            className="nav-icon dark-btn"
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            onClick={toggleTheme}
          >
            <i
              className={
                isLight ? "fa-solid fa-sun" : "fa-solid fa-moon"
              }
            />
          </button>
        </div>

        <button
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i
            className={
              menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"
            }
          />
        </button>
      </div>
    </nav>
  );
}
