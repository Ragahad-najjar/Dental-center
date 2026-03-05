import { Link } from 'react-router-dom';
import {FaTooth,FaTeeth, FaSmile,FaArrowRight } from 'react-icons/fa';
import {Brush,Shield, Sparkles } from 'lucide-react';
import './services.css';

const Services = () => {
  const services = [
    {
      icon: <FaTooth />,
      title: 'Teeth Whitening',
      description: 'Professional teeth whitening for a brighter, more confident smile',
      price: 'Starting from $199'
    },
    {
      icon: <FaTeeth />,
      title: 'Dental Implants',
      description: 'Permanent solution for missing teeth with natural-looking results',
      price: 'Starting from $999'
    },
    {
      icon: <Brush />,
      title: 'Root Canal',
      description: 'Pain-free root canal treatment to save your natural teeth',
      price: 'Starting from $499'
    },
    {
      icon: <FaSmile />,
      title: 'Orthodontics',
      description: 'Modern braces and clear aligners for perfect smile alignment',
      price: 'Starting from $1499'
    },
    {
      icon: <Shield />,
      title: 'Preventive Care',
      description: 'Regular check-ups and cleaning to maintain oral health',
      price: 'Starting from $79'
    },
    {
      icon: <Sparkles />,
      title: 'Cosmetic Dentistry',
      description: 'Veneers and bonding to enhance your smile aesthetics',
      price: 'Starting from $299'
    }
  ];

  return (
    <section className="services">
      <div className="container">
        <div className="services-header">
          <span className="services-subtitle">What We Offer</span>
          <h2 className="services-title">Our Premium Dental Services</h2>
          <p className="services-description">
            Comprehensive dental care tailored to your needs with modern technology and experienced professionals
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-footer">
                <span className="service-price">{service.price}</span>
                <Link to="#" className="service-link">
                  Learn More <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <Link to="#" className="services-btn">
            Book Your Appointment Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;