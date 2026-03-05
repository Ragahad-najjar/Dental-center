import { Link } from 'react-router-dom';
import { Activity, Calendar, Clock, Users } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Dr. Sinan Dental Clinic
              <span className="hero-title-highlight">Your Smile, Our Passion</span>
            </h1>
            <p className="hero-description">
              We provide the best dental care services with modern technology and experienced professionals
            </p>
            <div className="hero-buttons">
              <Link to="#" className="hero-btn hero-btn-primary">
                <Calendar size={20} />
                Book Appointment
              </Link>
              <Link to="#" className="hero-btn hero-btn-outline">
                Our Services
              </Link>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="hero-stat-card">
              < Activity className="hero-stat-icon" />
              <div className="hero-stat-info">
                <span className="hero-stat-number">15+</span>
                <span className="hero-stat-label">Years Experience</span>
              </div>
            </div>
            <div className="hero-stat-card">
              <Users className="hero-stat-icon" />
              <div className="hero-stat-info">
                <span className="hero-stat-number">5000+</span>
                <span className="hero-stat-label">Happy Patients</span>
              </div>
            </div>
            <div className="hero-stat-card">
              <Clock className="hero-stat-icon" />
              <div className="hero-stat-info">
                <span className="hero-stat-number">24/7</span>
                <span className="hero-stat-label">Emergency Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;