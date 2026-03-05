import { Link } from 'react-router-dom';
import {  Activity, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              < Activity className="footer-logo-icon" />
              <span className="footer-logo-text">Dr. Sinan Dental Clinic</span>
            </div>
            <p className="footer-description">
              Providing exceptional dental care with modern technology and experienced professionals
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link"><Facebook size={20} /></a>
              <a href="#" className="footer-social-link"><Instagram size={20} /></a>
              <a href="#" className="footer-social-link"><Twitter size={20} /></a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Our Services</h3>
            <ul className="footer-links">
              <li>Teeth Whitening</li>
              <li>Dental Implants</li>
              <li>Orthodontics</li>
              <li>Root Canal</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} />
                <span>Damascus, Syria</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+963 987 654 321</span>
              </li>
              <li>
                <Mail size={18} />
                <span>info@dr-sinan.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Dr. Sinan Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;