import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../Assets/Css/footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="tandora-container">
        <div className="footer-top">
          <div className="footer-brand">
            <strong>TANDORA</strong>
            <p>Where Passion Moves, Magic Happens.</p>
          </div>

          <nav className="footer-links" aria-label="Footer Navigation">
            <NavLink to="/home" end>
              Home
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/classes">Types of Classes</NavLink>
            <NavLink to="/appointment">Appointment</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/policies">Terms &amp; Privacy</NavLink>
            <NavLink to="/terms">Terms &amp; Conditions</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
          </nav>

          <div className="footer-socials" aria-label="Social Media">
            <Link className="social-link" to="/contact" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
              </svg>
            </Link>
            <Link className="social-link" to="/gallery" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.5A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.5 7.64.5 7.64.5s5.93 0 7.64-.5a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.25v-6.5L15.5 12 10 15.25Z" />
              </svg>
            </Link>
            <Link className="social-link" to="/about" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </Link>
          </div>
        </div>

        <hr className="footer-divider" />
        <p className="footer-bottom">
          &copy; 2026 TANDORA Dance Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
