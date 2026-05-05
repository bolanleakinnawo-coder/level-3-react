import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">SQI</div>

      {/* Links */}
      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>

      {/* Button */}
      <div className="nav-btn">
        <button>Get Started</button>
      </div>
    </nav>
  );
};

export default Navbar;
