import { useState } from "react";
import "./nav.css";
import { Link } from "react-router-dom";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">
        📚 <span>eBookHub</span>
      </div>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <Link to="/homePage">Home</Link>
        <Link to="/bookListing">Ebooks</Link>
        <a href="#categories">Categories</a>
        <a href="#bestsellers">Best Sellers</a>
        <a href="#contact">Contact</a>

        <button className="login-btn">Login</button>
      </nav>

      <div
        className={menuOpen ? "hamburger active" : "hamburger"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}