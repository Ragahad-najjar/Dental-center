import { Link } from 'react-router-dom';
import { FaTooth,FaHeartbeat, FaClock,} from 'react-icons/fa';
import { Users,Target,Eye,Award,CheckCircle } from 'lucide-react';
import './AboutPage.css';

const AboutPage = () => {
  const team = [
    {
      name: 'Dr. Sinan Ahmed',
      role: 'Lead Dentist',
      specialty: 'Implantology & Cosmetic Dentistry',
      image: 'https://ui-avatars.com/api/?name=Dr.+Sinan&background=2563eb&color=fff&size=128',
      experience: '15+ years'
    },
    {
      name: 'Dr. Sarah Khalil',
      role: 'Orthodontist',
      specialty: 'Braces & Aligners',
      image: 'https://ui-avatars.com/api/?name=Dr.+Sarah&background=3b82f6&color=fff&size=128',
      experience: '10+ years'
    },
    {
      name: 'Dr. Mahmoud Ali',
      role: 'Oral Surgeon',
      specialty: 'Surgery & Implants',
      image: 'https://ui-avatars.com/api/?name=Dr.+Mahmoud&background=1d4ed8&color=fff&size=128',
      experience: '12+ years'
    },
    {
      name: 'Dr. Layla Hassan',
      role: 'Pediatric Dentist',
      specialty: 'Children Dentistry',
      image: 'https://ui-avatars.com/api/?name=Dr.+Layla&background=60a5fa&color=fff&size=128',
      experience: '8+ years'
    }
  ];

  const milestones = [
    { year: '2010', title: 'Clinic Founded', description: 'Dr. Sinan opened the clinic with a vision for excellence' },
    { year: '2015', title: 'Expansion', description: 'Added 3 new treatment rooms and modern equipment' },
    { year: '2018', title: 'Digital Transformation', description: 'Implemented digital X-rays and 3D imaging' },
    { year: '2020', title: 'Specialists Team', description: 'Expanded to 4 specialist dentists' },
    { year: '2024', title: '5000+ Patients', description: 'Achieved milestone of 5000 happy patients' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="about-hero-title">About Dr. Sinan Dental Clinic</h1>
          <p className="about-hero-description">
            Excellence in dental care with a personal touch since 2010
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <span className="section-subtitle">Our Story</span>
              <h2 className="section-title">A Legacy of Healthy Smiles</h2>
              <p className="story-text">
                Founded in 2010 by Dr. Sinan Ahmed, our clinic has grown from a small practice 
                to one of the most trusted dental centers in the region. What started as a dream 
                to provide exceptional dental care has become a reality serving thousands of 
                happy patients.
              </p>
              <p className="story-text">
                Today, we combine years of experience with the latest technology to offer 
                comprehensive dental care for the whole family. Our commitment to excellence 
                and patient comfort remains at the heart of everything we do.
              </p>
              
              <div className="story-features">
                <div className="story-feature">
                  <CheckCircle className="feature-icon" />
                  <span>15+ Years Experience</span>
                </div>
                <div className="story-feature">
                  <CheckCircle className="feature-icon" />
                  <span>5000+ Happy Patients</span>
                </div>
                <div className="story-feature">
                  <CheckCircle className="feature-icon" />
                  <span>4 Specialist Dentists</span>
                </div>
                <div className="story-feature">
                  <CheckCircle className="feature-icon" />
                  <span>Modern Technology</span>
                </div>
              </div>
            </div>
            
            <div className="story-image">
              <div className="story-stats-card">
                <div className="stat-item">
                  <FaTooth className="stat-icon" />
                  <div>
                    <span className="stat-value">15+</span>
                    <span className="stat-label">Years</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Users className="stat-icon" />
                  <div>
                    <span className="stat-value">5000+</span>
                    <span className="stat-label">Patients</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Award className="stat-icon" />
                  <div>
                    <span className="stat-value">100%</span>
                    <span className="stat-label">Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <Target className="mission-icon" />
              <h3>Our Mission</h3>
              <p>
                To provide exceptional dental care in a comfortable, welcoming environment 
                using the latest technology and techniques.
              </p>
            </div>
            
            <div className="mission-card">
              <Eye className="mission-icon" />
              <h3>Our Vision</h3>
              <p>
                To be the leading dental clinic known for excellence, innovation, and 
                creating beautiful, healthy smiles for our community.
              </p>
            </div>
            
            <div className="mission-card">
              <FaHeartbeat className="mission-icon" />
              <h3>Our Values</h3>
              <p>
                Integrity, compassion, excellence, and patient-centered care in everything 
                we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline">
        <div className="container">
          <div className="timeline-header">
            <span className="section-subtitle">Our Journey</span>
            <h2 className="section-title">Milestones & Achievements</h2>
          </div>
          
          <div className="timeline">
            {milestones.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="container">
          <div className="team-header">
            <span className="section-subtitle">Our Team</span>
            <h2 className="section-title">Meet Our Specialists</h2>
            <p className="team-description">
              Experienced professionals dedicated to your dental health
            </p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-specialty">{member.specialty}</p>
                  <div className="team-experience">
                    <FaClock className="exp-icon" />
                    <span>{member.experience}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Visit Us?</h2>
          <p>Book your appointment today and start your journey to a healthier smile</p>
          <Link to="#" className="cta-button">
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;