import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">⚡ DataAdmin</h2>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#records">Data Records</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;