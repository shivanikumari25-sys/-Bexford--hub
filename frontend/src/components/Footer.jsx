
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-column footer-about">

          <div className="footer-logo">
            <div className="footer-logo-icon">B</div>

            <div>
              <h2>Bexford</h2>
              <span>Business Hub</span>
            </div>
          </div>

          <p className="footer-description">
            Manage your business smarter with Bexford Business Hub.
            We help you organize customers, employees, products,
            orders and business activities in one place.
          </p>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">𝕏</a>
          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/dashboard/profile">My Profile</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>

        </div>

        {/* Services */}
        <div className="footer-column">

          <h3>Management</h3>

          <ul>
            <li><Link to="/dashboard/customers">Customers</Link></li>
            <li><Link to="/dashboard/employees">Employees</Link></li>
            <li><Link to="/dashboard/products">Products</Link></li>
            <li><Link to="/dashboard/orders">Orders</Link></li>
            <li><Link to="/dashboard/payments">Payments</Link></li>
          </ul>

        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>Contact Information</h3>

          <div className="footer-contact-item">
            <span>📍</span>
            <p>India</p>
          </div>

          <div className="footer-contact-item">
            <span>✉️</span>
            <a href="mailto:support@bexford.com">
              support@bexford.com
            </a>
          </div>

          <div className="footer-contact-item">
            <span>🌐</span>
            <span>Business Management Platform</span>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {currentYear} Bexford Business Hub. All Rights Reserved.
        </p>

        <div className="footer-bottom-links">
          <Link to="/about">About</Link>
          <Link to="/dashboard/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
