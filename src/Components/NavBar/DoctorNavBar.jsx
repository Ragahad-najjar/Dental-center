import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaTooth } from 'react-icons/fa';
import { Calendar, Users, Clock, Settings, LogOut, Activity, User } from 'lucide-react';
import './navbar.css';

const DoctorNavBar = () => {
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

  const doctor = {
    name: 'Dr. Sinan',
    avatar: 'https://ui-avatars.com/api/?name=Dr.+Sinan&background=1d4ed8&color=fff'
  };

  const links = [
    { path: '/Doctor', label: 'Dashboard', icon: <Activity className="nav-icon" /> },
    { path: '/Doctor/appointments', label: 'Appointments', icon: <Calendar className="nav-icon" /> },
    { path: '/Doctor/schedule', label: 'Schedule', icon: <Clock className="nav-icon" /> },
    { path: '/Doctor/patients', label: 'Patients', icon: <Users className="nav-icon" /> },
    { path: '/Doctor/settings', label: 'Settings', icon: <Settings className="nav-icon" /> }
  ];

  return (
    <header className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/doctor" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <FaTooth className="nav-logo-icon" />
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
                  {link.icon}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-user">
            <div className="nav-user-info">
              <img src={doctor.avatar} alt={doctor.name} className="nav-user-avatar" />
              <span className="nav-user-name">{doctor.name}</span>
            </div>
            
            <div className="nav-dropdown">
              <Link to="/doctor/profile" className="nav-dropdown-item" onClick={() => setMenuOpen(false)}>
                <User size={16} />
                Profile
              </Link>
              <Link to="/doctor/settings" className="nav-dropdown-item" onClick={() => setMenuOpen(false)}>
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

export default DoctorNavBar;