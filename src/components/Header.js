import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container d-flex align-items-center justify-content-between py-2">
        <Link to="/home" className="nav-brand">TMH</Link>
        <nav className="nav-links">
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/aboutus" className="nav-link">About Us</Link>
          <Link to="/rooms" className="nav-link">Rooms</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
