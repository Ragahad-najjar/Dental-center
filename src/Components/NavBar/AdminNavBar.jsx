import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaUserCog, FaUserShield, FaUsers, FaCalendarAlt, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { Settings, LogOut, User, Calendar, BarChart, Activity } from 'lucide-react';
import './NavBar.css';

const AdminNavBar = () => {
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

  const admin = {
    name: 'Admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin&background=2563eb&color=fff' 
  };

  const links = [
    { path: '/admin', label: 'Dashboard', icon: <BarChart className="nav-icon" /> },
   /*  { path: '/admin/users', label: 'Users', icon: <FaUsers className="nav-icon" /> }, */
    { path: '/admin/doctors', label: 'Doctors', icon: <FaUserCog className="nav-icon" /> },
    { path: '/admin/appointments', label: 'Appointments', icon: <Calendar className="nav-icon" /> },
    /* { path: '/admin/services', label: 'Services', icon: <Activity className="nav-icon" /> }, */
    { path: '/admin/profile', label: 'Profile', icon: <User className="nav-icon" /> },
  ];

  return (
    <header className={`nav-header admin-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="#" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <FaUserShield className="nav-logo-icon" />
          <span className="nav-logo-text">Admin Panel</span>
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
              <img src={admin.avatar} alt={admin.name} className="nav-user-avatar" />
              <span className="nav-user-name">{admin.name}</span>
            </div>
            
            <div className="nav-dropdown">
              <Link to="#" className="nav-dropdown-item" onClick={() => setMenuOpen(false)}>
                <User size={16} />
                Profile
              </Link>
              <Link to="#" className="nav-dropdown-item" onClick={() => setMenuOpen(false)}>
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

export default AdminNavBar;