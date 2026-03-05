import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTooth, FaEnvelope, FaLock } from 'react-icons/fa'; 
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    
    navigate('/user');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            <div className="brand-icon-wrapper">
              <FaTooth className="brand-icon" />
            </div>
            <h1 className="brand-title">Dr. Sinan Dental Clinic</h1>
            <p className="brand-subtitle">Your Smile, Our Passion</p>
            
            <div className="brand-features">
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>15+ Years Experience</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>5000+ Happy Patients</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>24/7 Emergency Care</span>
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>
                <span>Modern Technology</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-side">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your patient account</p>
            </div>
            {/* Login Form */}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>
                <Link to="#" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="login-btn">
                Sign In as Patient
              </button>
            </form>

            <div className="register-link">
              Don't have an account?
              <Link to="/register">Create Account</Link>
            </div>

            <div className="demo-credentials">
              <p className="demo-title">Demo Credentials:</p>
              <div className="credentials-box">
                <p><strong>Patient:</strong> patient@example.com / 123456</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;