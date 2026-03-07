// App.jsx
import {  Routes, Route } from 'react-router-dom'
import HomePage from './Pages/HomePage/HomePage'
import NavBar from './Components/NavBar/NavBar'
import Footer from './Components/Footer/Footer'
import AboutPage from './Pages/AboutPage/AboutPage'
import ContactPage from './Pages/ContactPage/ContactPage'
import LoginPage from './Pages/LoginPage/LoginPage'
import RegisterPage from './Pages/RegisterPage/RegisterPage'
import UserDashboard from './Pages/UserDashboard/UserDashboard'
import AppointmentsPage from './Pages/AppointmentsPage/AppointmentsPage'
import UserProfilePage from './Pages/UserProfilePage/UserProfilePage' 
import DoctorDashboard from './Pages/DoctorDashboard/DoctorDashboard'
import DoctorProfile from './Pages/DoctorProfile/DoctorProfile'
import DoctorAppointments from './Pages/DoctorAppointments/DoctorAppointments'
import DoctorServices from './Pages/DoctorServices/DoctorServices'
import AdminDashboard from './Pages/AdminDashboard/AdminDashboard'
import AdminDoctors from './Pages/AdminDoctorsManagment/AdminDoctors'
import AdminAppointments from './Pages/AdminAppointments/AdminAppointments'
import AdminProfile from './Pages/AdminProfile/AdminProfile'
function App() {
  return (
    < div className='App'>
    <NavBar/>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/contact" element={<ContactPage />}/>
        <Route path="/login" element={<LoginPage />}/>
        <Route path="/register" element={<RegisterPage />}/>
        {/*User Route*/}
        <Route path="/User" element={<UserDashboard />} />
        <Route path="/User/appointments" element={<AppointmentsPage />} />
        <Route path="/User/profile" element={<UserProfilePage />} />
        {/* Doctor Route*/}
        <Route path='/Doctor' element={<DoctorDashboard />} /> 
        <Route path='/Doctor/profile' element={<DoctorProfile/>} /> 
        <Route path='/Doctor/appointments' element={<DoctorAppointments/>} /> 
        <Route path='/Doctor/services' element={<DoctorServices/>} /> 
        {/* Admin Route */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<AdminDoctors />} />
        <Route path="/admin/appointments" element={<AdminAppointments />} />
        <Route path="/Admin/profile" element={<AdminProfile />} />
      </Routes>
      <Footer/>
      </div>
  );
}

export default App;
