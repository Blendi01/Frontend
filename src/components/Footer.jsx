import React from "react";
import "./Footer.css";
import Twitter from "../assets/fa-twitter.svg";
import Facebook from "../assets/fa-facebook-square.svg";
import Instagram from "../assets/fa-instagram.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h3>Startup 3</h3>

        <div className="footer-links">
          <p>Privacy Policy</p>
          <p>Terms</p>
          <img src={Twitter} alt="Twitter" className="icon" />
          <img src={Facebook} alt="Facebook" className="icon" />
          <img src={Instagram} alt="Instagram" className="icon" />
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div className="footer-menu">
          <p>Tour</p>
          <p>Features</p>
          <p>Pricing Plans</p>
          <p>Our Works</p>
          <p>Brands</p>
          <p>Contacts</p>
        </div>
<p>© {new Date().getFullYear()} Blendion Heta. All rights reserved.</p>      </div>
    </footer>
  );
}
