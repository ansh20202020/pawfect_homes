import React from "react";
import { Link } from "react-router-dom";
import logo from "./images/logo.png";
import './footer.css';
const Footer = () => {
  return (
    <footer className="footer">
      <div className="upper-footer ">
        <Link className="logo-container" to="/">
          <img className="logo" src={logo} alt="PawFinds Logo" />
          </Link>
          <p className="pawfecthomes-para">PawfectHomes</p>
  
      </div>
      <div className="below-footer">
        <p>
          You can reach me at{" "}
          <a className="mail-links" href="mailto:snehatripathi0212@gmail.com">
            snehatripathi0212@gmail.com
          </a>
        </p>
        <p>
          <a
            className="contact-links"
            href="https://www.linkedin.com/in/sneha-tripathi-457a96253/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-linkedin-square"></i> Linkedin
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-github"></i> GitHub
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-instagram"></i> Instagram
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-whatsapp"></i> WhatsApp
          </a>
        </p>
        <p>&copy; Find your perfect pet companion with PawfectHomes - Where love and friendship begin!</p>
      </div>
    </footer>
  );
};

export default Footer;
