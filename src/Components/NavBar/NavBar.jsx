import { useLocation } from 'react-router-dom';
import MainNavBar from './MainNavBar';
import UserNavBar from './UserNavBar';
import DoctorNavBar from './DoctorNavBar';
import AdminNavBar from './AdminNavBar';

const NavBar = () => {
  const location = useLocation();
  const path = location.pathname;

  if (path.startsWith('/admin')) {
    return <AdminNavBar />;
  }

  if (path.startsWith('/Doctor')) {
    return <DoctorNavBar />;
  }
  
  if (path.startsWith('/User')) {
    return <UserNavBar />;
  }
  
  return <MainNavBar />;
};

export default NavBar;