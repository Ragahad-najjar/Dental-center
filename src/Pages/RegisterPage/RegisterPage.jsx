import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaTooth, 
  FaEnvelope, 
  FaLock, 
  FaUserMd, 
  FaUser,
  FaPhone,
  FaCalendarAlt,
  FaVenusMars
} from 'react-icons/fa';
import './RegisterPage.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (userType === 'patient') {
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
    }
    
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Register attempt:', { userType, ...formData });
      navigate('/login');
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Left Side - Form */}
        <div className="register-form-side">
          <div className="form-wrapper">
            <Link to="/" className="back-link">
              ← Back to Home
            </Link>

            <div className="form-header">
              <h2>Create Account</h2>
              <p>Join us for better dental care</p>
            </div>

            {/* User Type Toggle */}
            <div className="user-type-toggle">
              <button
                className={`type-btn ${userType === 'patient' ? 'active' : ''}`}
                onClick={() => setUserType('patient')}
              >
                <FaUser className="btn-icon" />
                Patient
              </button>
              <button
                className={`type-btn ${userType === 'doctor' ? 'active' : ''}`}
                onClick={() => setUserType('doctor')}
              >
                <FaUserMd className="btn-icon" />
                Doctor
              </button>
            </div>

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={errors.firstName ? 'error' : ''}
                  />
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={errors.lastName ? 'error' : ''}
                  />
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>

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
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <div className="input-wrapper">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                  />
                </div>
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              {userType === 'patient' && (
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <div className="input-wrapper">
                      <FaCalendarAlt className="input-icon" />
                      <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className={errors.dateOfBirth ? 'error' : ''}
                      />
                    </div>
                    {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <div className="input-wrapper">
                      <FaVenusMars className="input-icon" />
                      <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className={errors.gender ? 'error' : ''}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    {errors.gender && <span className="error-message">{errors.gender}</span>}
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'error' : ''}
                  />
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? 'error' : ''}
                  />
                </div>
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>

              <div className="terms-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/terms" className="terms-link">Terms of Service</Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                  </span>
                </label>
                {errors.agreeTerms && <span className="error-message">{errors.agreeTerms}</span>}
              </div>

              <button type="submit" className="register-btn">
                Create {userType === 'patient' ? 'Patient' : 'Doctor'} Account
              </button>
            </form>

            <div className="login-link">
              Already have an account?
              <Link to="/login">Sign In</Link>
            </div>
          </div>
        </div>

        {/* Right Side - Features */}
        <div className="register-features">
          <div className="features-content">
            <div className="features-icon-wrapper">
              <FaTooth className="features-icon" />
            </div>
            <h2 className="features-title">Join Our Dental Family</h2>
            <p className="features-subtitle">Experience the best dental care with:</p>
            
            <ul className="features-list">
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Modern equipment & technology</span>
              </li>
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Experienced specialist doctors</span>
              </li>
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Painless treatments</span>
              </li>
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Flexible appointment scheduling</span>
              </li>
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Emergency care 24/7</span>
              </li>
              <li className="feature-item">
                <span className="feature-bullet">✓</span>
                <span>Insurance accepted</span>
              </li>
            </ul>

            <div className="features-testimonial">
              <p>"Best dental clinic I've ever visited. Professional and caring staff!"</p>
              <div className="testimonial-author">
                <strong>- Sarah Johnson</strong>
                <span>Happy Patient</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;