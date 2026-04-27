import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-dark">
      <div className="container">
        <div className="footer-grid-top">
          
          {/* Left Column */}
          <div className="footer-brand-section">
            <Link to="/" className="footer-logo">
              <img src="/logo.png" alt="Shnoor Logo" />
              <div className="footer-logo-text">
                <span className="logo-title">SHNOOR INTERNATIONAL</span>
                <span className="logo-subtitle">Learning Management System</span>
              </div>
            </Link>
            <p className="footer-description">
              Transform your learning process with a platform that supports training paths, progress visibility, and skill validation in one consistent experience.
            </p>
            <div className="footer-socials">
              <a href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Middle Column */}
          <div className="footer-links-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/#training">Training</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="footer-contact-section">
            <h4 className="footer-heading">Contact & Support</h4>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <Mail size={18} className="contact-icon" />
                <div className="contact-details">
                  <span>info@shnoor.com (General)</span>
                  <span>proc@shnoor.com (Sales)</span>
                </div>
              </div>
              <div className="contact-info-item">
                <Phone size={18} className="contact-icon" />
                <div className="contact-details">
                  <span>+91-9429694298</span>
                  <span>+91-9041914601</span>
                </div>
              </div>
              <div className="contact-info-item">
                <MessageCircle size={18} className="contact-icon" />
                <div className="contact-details">
                  <a href="#" className="whatsapp-link">Message us on WhatsApp</a>
                </div>
              </div>
              <div className="contact-info-item">
                <MapPin size={18} className="contact-icon" />
                <div className="contact-details">
                  <span>10009 Mount Tabor Road</span>
                  <span>City, Odessa Missouri, United States</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="copyright">
             &copy; 2026 Shnoor International. All rights reserved.
          </div>
          <div className="footer-legal-links">
            <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
            <Link to="/terms" target="_blank" rel="noopener noreferrer">Terms & Conditions</Link>
            <Link to="/cookie-policy" target="_blank" rel="noopener noreferrer">Cookie Policy</Link>
            <a href="/company-profile.pdf" download="Shnoor_Company_Profile.pdf" target="_blank" rel="noreferrer">Company Profile</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
