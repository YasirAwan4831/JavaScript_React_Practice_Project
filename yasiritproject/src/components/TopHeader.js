import React from 'react';

const TopHeader = () => {
  return (
    <header className="top-bar">
      <div className="container">
        <div className="brand-logo">
          <i className="fas fa-shopping-bag"></i> Brand
        </div>
        <div className="search-box">
          <input type="text" placeholder="Search..." />
          <select>
            <option>All category</option>
          </select>
          <button className="search-btn">Search</button>
        </div>
        <div className="user-options">
          <div className="option">
            <i className="far fa-user"></i>
            <span>Profile</span>
          </div>
          <div className="option">
            <i className="far fa-envelope"></i>
            <span>Message</span>
          </div>
          <div className="option">
            <i className="fas fa-box"></i>
            <span>Orders</span>
          </div>
          <div className="option">
            <i className="fas fa-shopping-cart"></i>
            <span>My cart</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;