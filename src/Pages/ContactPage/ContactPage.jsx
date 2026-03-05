import { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin 
} from 'react-icons/fa';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا منطق إرسال النموذج
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-hero-title">Get In Touch</h1>
          <p className="contact-hero-description">
            We're here to answer your questions and schedule your visit
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">
                <FaPhone />
              </div>
              <h3>Call Us</h3>
              <p>+963 987 654 321</p>
              <p>+963 123 456 789</p>
              <span className="info-note">24/7 Emergency</span>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3>Email Us</h3>
              <p>info@dr-sinan.com</p>
              <p>appointments@dr-sinan.com</p>
              <span className="info-note">Reply within 24h</span>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Visit Us</h3>
              <p>123 Main Street</p>
              <p>Damascus, Syria</p>
              <span className="info-note">Free Parking</span>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaClock />
              </div>
              <h3>Working Hours</h3>
              <p>Mon-Fri: 9:00 AM - 8:00 PM</p>
              <p>Sat: 10:00 AM - 4:00 PM</p>
              <span className="info-note">Sunday Closed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Form Section */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Map */}
            <div className="contact-map">
              <div className="map-container">
                <iframe
                  title="clinic-location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13319.945839687376!2d36.2765!3d33.5138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDMwJzQ5LjciTiAzNsKwMTYnMzUuNCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="form-title">Send Us a Message</h2>
              
              {submitted && (
                <div className="form-success">
                  Thank you for contacting us! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="contact-social">
        <div className="container">
          <h2>Connect With Us</h2>
          <p>Follow us on social media for updates and dental tips</p>
          
          <div className="social-links">
            <a href="#" className="social-link facebook">
              <FaFacebook />
            </a>
            <a href="#" className="social-link instagram">
              <FaInstagram />
            </a>
            <a href="#" className="social-link twitter">
              <FaTwitter />
            </a>
            <a href="#" className="social-link linkedin">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <div className="container">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I book an appointment?</h3>
              <p>You can book online through our website, call us, or visit the clinic in person.</p>
            </div>
            
            <div className="faq-item">
              <h3>What insurance do you accept?</h3>
              <p>We accept most major insurance plans. Contact us to verify your coverage.</p>
            </div>
            
            <div className="faq-item">
              <h3>Do you handle emergencies?</h3>
              <p>Yes, we have 24/7 emergency services. Call our emergency line anytime.</p>
            </div>
            
            <div className="faq-item">
              <h3>What should I bring to first visit?</h3>
              <p>Bring your ID, insurance card, and any previous dental records if available.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;