import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import {  Activity } from 'lucide-react';
import './NavBar.css';

const MainNavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '#', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="#" className="nav-logo" onClick={() => setMenuOpen(false)}>
          < Activity className="nav-logo-icon" />
          <span className="nav-logo-text">Dr. Sinan Dental Clinic</span>
        </Link>

        <button className="nav-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

        <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            {links.map(link => (
              <li key={link.path}>
                <Link 
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <Link to="#" className="nav-btn nav-btn-outline" >
              Patient Login
            </Link>
            <Link to="/login" className="nav-btn nav-btn-primary" >
              Doctor Login
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default MainNavBar;