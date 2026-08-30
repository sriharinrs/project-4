import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <div className="logo">
        <img src={logo} alt="Vetri IT Solutions logo" />
      </div>
      <div className="nav-links">
         <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/solution">Solution</Link>
        <Link to="/service">Service</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="button">
        <button>Get Consultation</button>
      </div>
    </nav>
  );
}

