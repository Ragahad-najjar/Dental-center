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
      </Routes>
      <Footer/>
      </div>
  );
}

export default App;
