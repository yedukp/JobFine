import { useState } from "react";
import "./Navbar.css";
import { navLinks } from "../data";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar container">
      <Link to="/" className="logo"><span>◥</span> JobFine</Link>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        {navLinks.map((l) => (
          <a key={l} href="#">{l}</a>
        ))}
        <a href="#" className="btn nav-cta-mobile">Book A Demo</a>
      </nav>

      <a href="#" className="btn nav-cta">Book A Demo</a>

      <button
        className="burger"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
    </header>
  );
}