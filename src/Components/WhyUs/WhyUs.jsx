import { FaUserMd,FaClock, FaStar } from 'react-icons/fa';
  import { Shield, Users, TrendingUp  } from 'lucide-react';
  import './WhyUs.css';
  
  const WhyUs = () => {
    const features = [
      {
        icon: <FaUserMd />,
        title: 'Expert Dentists',
        description: 'Team of experienced specialists with 15+ years in dental care'
      },
      {
        icon: <FaClock />,
        title: 'Flexible Hours',
        description: '24/7 emergency services and weekend appointments available'
      },
      {
        icon: <Shield />,
        title: 'Modern Technology',
        description: 'Latest dental equipment and digital solutions for pain-free treatment'
      },
      {
        icon: <FaStar />,
        title: 'Quality Guarantee',
        description: '100% satisfaction guaranteed with premium materials'
      },
      {
        icon: <Users />,
        title: 'Personalized Care',
        description: 'Individual treatment plans tailored to your specific needs'
      },
      {
        icon: <TrendingUp />,
        title: 'Affordable Prices',
        description: 'Competitive prices with flexible payment options'
      }
    ];
  
    return (
      <section className="why-us">
        <div className="container">
          <div className="why-us-grid">
            <div className="why-us-content">
              <span className="why-us-subtitle">Why Choose Us</span>
              <h2 className="why-us-title">We Care About Your Smile</h2>
              <p className="why-us-description">
                Our clinic combines expertise, technology, and compassion to provide 
                the best dental care experience for you and your family.
              </p>
              
              <div className="why-us-stats">
                <div className="stat-item">
                  <span className="stat-number">5000+</span>
                  <span className="stat-label">Happy Patients</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Emergency</span>
                </div>
              </div>
            </div>
  
            <div className="why-us-features">
              {features.map((feature, index) => (
                <div className="feature-card" key={index}>
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-info">
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default WhyUs;