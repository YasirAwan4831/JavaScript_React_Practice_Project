import React from 'react';

const Navigation = () => {
  return (
    <nav className="nav-bar">
      <div className="container">
        <ul className="nav-links">
          <li><i className="fas fa-bars"></i> All category</li>
          <li>Hot offers</li>
          <li>Gift boxes</li>
          <li>Projects</li>
          <li>Menu item</li>
          <li>Help <i className="fas fa-chevron-down"></i></li>
        </ul>
        <div className="nav-right">
          <select><option>English, USD</option></select>
          <select><option>Ship to Germany</option></select>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;