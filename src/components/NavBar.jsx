import React from "react";
import { Link } from "react-router-dom";
import "../compCss/NavBar.css";

export default function NavBar() {
  return (
    <nav className="nav-container">
      <div className="nav-logo">💲MoneyTrack</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/tracker">Tracker</Link></li>
      </ul>
    </nav>
  );
}
