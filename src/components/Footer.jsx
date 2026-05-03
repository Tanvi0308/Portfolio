import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          TP<span>.</span>
        </div>
        <p>Built with React & Vite.</p>
        <p className="copyright">
          &copy; {new Date().getFullYear()} Tanvi Patil. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
