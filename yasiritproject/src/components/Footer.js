import React from 'react';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="brand-logo">
            <i className="fas fa-shopping-bag"></i> Brand
          </div>
          <p className="brand-desc">
            Best information about the company gies here but now lorem ipsum is
          </p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li><a href="#">Find store</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Blogs</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Partnership</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Find store</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Blogs</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Money Refund</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>For users</h4>
          <ul>
            <li><a href="#">Login</a></li>
            <li><a href="#">Register</a></li>
            <li><a href="#">Settings</a></li>
            <li><a href="#">My Orders</a></li>
          </ul>
        </div>

        <div className="footer-app">
          <h4>Get app</h4>
          <div className="app-links">
            <a href="#"><img src="/images/app-store.png" alt="Download on App Store" /></a>
            <a href="#"><img src="/images/google-play.png" alt="Get it on Google Play" /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">© 2025 Muhammad Yasir. All rights reserved.</p>
        <div className="language-select">
          <img src="/images/flag-usa.png" alt="USA" width="16" />
          <select>
            <option>English</option>
            <option>العربية</option>
            <option>Français</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>中文</option>
          </select>
        </div>
      </div>
    </footer>
  );
};

export default Footer;