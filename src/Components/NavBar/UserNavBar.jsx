import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaTooth } from 'react-icons/fa';
import {  Activity, Calendar, Clock, User, FileText, Settings, LogOut } from 'lucide-react';
import './NavBar.css';

const UserNavBar = () => {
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

  const user = {
    name: 'John Doe',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff'
  };

  const links = [
    { path: '/User', label: 'Dashboard', icon: <FaTooth className="nav-icon" /> },
    { path: '/User/book', label: 'Book Appointment', icon: <Calendar className="nav-icon" /> },
    { path: '/User/appointments', label: 'My Appointments', icon: <Clock className="nav-icon" /> },
   /*  { path: '/User/profile', label: 'Profile', icon: <User className="nav-icon" /> },
    { path: '/User/records', label: 'Medical Records', icon: <FileText className="nav-icon" /> } */
  ];

  return (
    <header className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="#" className="nav-logo" >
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
                  onClick={() => setMenuOpen(false)}>
                  {link.icon}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-user">
            <div className="nav-user-info">
              <img src={user.avatar} alt={user.name} className="nav-user-avatar" />
              <span className="nav-user-name">{user.name}</span>
            </div>
            
            <div className="nav-dropdown">
              <Link to="#" className="nav-dropdown-item">
                <User size={16} />
                Profile
              </Link>
              <Link to="#" className="nav-dropdown-item">
                <Settings size={16} />
                Settings
              </Link>
              <div className="nav-dropdown-divider"></div>
              <button className="nav-dropdown-item nav-dropdown-logout">
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default UserNavBar;