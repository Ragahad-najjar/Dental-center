import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaEnvelope, FaPhoneAlt, FaCalendarAlt, FaMapMarkerAlt,
        FaEdit, FaCamera, FaShieldAlt, FaCreditCard, FaFileInvoice, FaClock,
        FaCheckCircle, FaIdCard, FaVenusMars, FaPills, FaHeartbeat, FaStar,
        FaAward, FaChartLine, FaTimes, FaSave } from 'react-icons/fa';
import './UserProfilePage.css';

const UserProfilePage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  // بيانات المستخدم
  const [user, setUser] = useState({
    firstName: 'John',
    lastName: 'Doe',
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+963 987 654 321',
    dateOfBirth: '1990-05-15',
    age: 34,
    gender: 'Male',
    bloodType: 'O+',
    address: '123 Main Street, Damascus, Syria',
    memberSince: 'January 2024',
    lastVisit: 'March 15, 2024',
    nextAppointment: 'March 25, 2024',
    totalVisits: 12,
    loyaltyPoints: 1250,
    membershipTier: 'Gold Member',
    insuranceProvider: 'HealthCare Plus',
    insuranceNumber: 'HC123456789',
    emergencyContact: {
      name: 'Jane Doe',
      relation: 'Spouse',
      phone: '+963 123 456 789'
    }
  });

  // نسخة للتحرير
  const [editForm, setEditForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth,
    gender: user.gender,
    bloodType: user.bloodType,
    address: user.address,
    emergencyName: user.emergencyContact.name,
    emergencyRelation: user.emergencyContact.relation,
    emergencyPhone: user.emergencyContact.phone
  });

  // إحصائيات
  const stats = [
    { icon: <FaClock />, value: user.totalVisits, label: 'Visits', color: 'blue' },
    { icon: <FaStar />, value: '4.8', label: 'Rating', color: 'yellow' },
    { icon: <FaAward />, value: user.membershipTier.split(' ')[0], label: 'Tier', color: 'purple' },
    { icon: <FaChartLine />, value: user.loyaltyPoints, label: 'Points', color: 'green' }
  ];

  // المواعيد القادمة
  const upcomingAppointments = [
    { date: 'Mar 25', time: '10:30 AM', doctor: 'Dr. Sinan Ahmed', service: 'Teeth Cleaning' },
    { date: 'Apr 02', time: '02:15 PM', doctor: 'Dr. Sarah Khalil', service: 'Root Canal' }
  ];

  // آخر الفواتير
  const recentInvoices = [
    { date: 'Mar 15', service: 'Teeth Cleaning', amount: '$150', status: 'Paid' },
    { date: 'Feb 20', service: 'X-Ray', amount: '$80', status: 'Paid' },
    { date: 'Jan 10', service: 'Filling', amount: '$200', status: 'Paid' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm({
      ...editForm,
      [name]: value
    });
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      bloodType: user.bloodType,
      address: user.address,
      emergencyName: user.emergencyContact.name,
      emergencyRelation: user.emergencyContact.relation,
      emergencyPhone: user.emergencyContact.phone
    });
    setIsEditing(false);
  };

  const handleSaveEdit = () => {
    // تحديث بيانات المستخدم
    setUser({
      ...user,
      firstName: editForm.firstName,
      lastName: editForm.lastName,
      fullName: `${editForm.firstName} ${editForm.lastName}`,
      email: editForm.email,
      phone: editForm.phone,
      dateOfBirth: editForm.dateOfBirth,
      gender: editForm.gender,
      bloodType: editForm.bloodType,
      address: editForm.address,
      emergencyContact: {
        name: editForm.emergencyName,
        relation: editForm.emergencyRelation,
        phone: editForm.emergencyPhone
      }
    });
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="uprofile">
      {/* Success Message */}
      {showSuccess && (
        <div className="uprofile-success-message">
          <FaCheckCircle className="uprofile-success-icon" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {/* Edit Modal */}
      {isEditing && (
        <div className="uprofile-modal-overlay">
          <div className="uprofile-modal">
            <div className="uprofile-modal-header">
              <h2>Edit Profile</h2>
              <button onClick={handleCancelEdit} className="uprofile-modal-close">
                <FaTimes />
              </button>
            </div>
            
            <div className="uprofile-modal-body">
              <div className="uprofile-edit-avatar-section">
                <img 
                  src={selectedAvatar || `https://ui-avatars.com/api/?name=${editForm.firstName}+${editForm.lastName}&background=2563eb&color=fff&size=128`} 
                  alt="Profile" 
                  className="uprofile-edit-avatar"
                />
                <label htmlFor="modal-avatar-upload" className="uprofile-edit-avatar-btn">
                  <FaCamera />
                  <input 
                    type="file" 
                    id="modal-avatar-upload" 
                    accept="image/*" 
                    onChange={handleAvatarChange}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <div className="uprofile-edit-form">
                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={editForm.firstName}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                  <div className="uprofile-edit-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={editForm.lastName}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                </div>

                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                  <div className="uprofile-edit-group">
                    <label>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                </div>

                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={editForm.dateOfBirth}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                  <div className="uprofile-edit-group">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={editForm.gender}
                      onChange={handleInputChange}
                      className="uprofile-edit-select"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>Blood Type</label>
                    <select
                      name="bloodType"
                      value={editForm.bloodType}
                      onChange={handleInputChange}
                      className="uprofile-edit-select"
                    >
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                  <div className="uprofile-edit-group">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      value={editForm.address}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                </div>

                <div className="uprofile-edit-section-title">Emergency Contact</div>

                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>Contact Name</label>
                    <input
                      type="text"
                      name="emergencyName"
                      value={editForm.emergencyName}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                  <div className="uprofile-edit-group">
                    <label>Relation</label>
                    <input
                      type="text"
                      name="emergencyRelation"
                      value={editForm.emergencyRelation}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                </div>

                <div className="uprofile-edit-row">
                  <div className="uprofile-edit-group">
                    <label>Emergency Phone</label>
                    <input
                      type="text"
                      name="emergencyPhone"
                      value={editForm.emergencyPhone}
                      onChange={handleInputChange}
                      className="uprofile-edit-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="uprofile-modal-footer">
              <button onClick={handleCancelEdit} className="uprofile-modal-cancel">
                Cancel
              </button>
              <button onClick={handleSaveEdit} className="uprofile-modal-save">
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header with Cover Image */}
      <div className="uprofile-header">
        <div className="uprofile-cover">
          <div className="uprofile-cover-overlay"></div>
        </div>
        
        <div className="uprofile-header-content">
          <div className="uprofile-avatar-wrapper">
            <img 
              src={selectedAvatar || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=2563eb&color=fff&size=200`} 
              alt={user.fullName}
              className="uprofile-avatar"
            />
          </div>
          
          <div className="uprofile-header-info">
            <h1 className="uprofile-name">{user.fullName}</h1>
            <div className="uprofile-badges">
              <span className="uprofile-badge premium">
                <FaAward /> {user.membershipTier}
              </span>
              <span className="uprofile-badge since">
                <FaCalendarAlt /> Member since {user.memberSince}
              </span>
            </div>
          </div>
          
          <button onClick={handleEditClick} className="uprofile-edit-profile">
            <FaEdit /> Edit Profile
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="uprofile-stats">
        {stats.map((stat, index) => (
          <div key={index} className={`uprofile-stat-card ${stat.color}`}>
            <div className="uprofile-stat-icon">{stat.icon}</div>
            <div className="uprofile-stat-info">
              <span className="uprofile-stat-value">{stat.value}</span>
              <span className="uprofile-stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="uprofile-grid">
        {/* Left Column - Personal Info */}
        <div className="uprofile-left">
          {/* Quick Info Card */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Quick Information</h3>
            </div>
            <div className="uprofile-quick-info">
              <div className="uprofile-info-item">
                <div className="uprofile-info-icon blue">
                  <FaEnvelope />
                </div>
                <div className="uprofile-info-content">
                  <span className="uprofile-info-label">Email</span>
                  <span className="uprofile-info-value">{user.email}</span>
                </div>
              </div>
              
              <div className="uprofile-info-item">
                <div className="uprofile-info-icon green">
                  <FaPhoneAlt />
                </div>
                <div className="uprofile-info-content">
                  <span className="uprofile-info-label">Phone</span>
                  <span className="uprofile-info-value">{user.phone}</span>
                </div>
              </div>
              
              <div className="uprofile-info-item">
                <div className="uprofile-info-icon purple">
                  <FaCalendarAlt />
                </div>
                <div className="uprofile-info-content">
                  <span className="uprofile-info-label">Date of Birth</span>
                  <span className="uprofile-info-value">
                    {new Date(user.dateOfBirth).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })} ({user.age} years)
                  </span>
                </div>
              </div>
              
              <div className="uprofile-info-item">
                <div className="uprofile-info-icon orange">
                  <FaMapMarkerAlt />
                </div>
                <div className="uprofile-info-content">
                  <span className="uprofile-info-label">Address</span>
                  <span className="uprofile-info-value">{user.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Information Card */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Medical Information</h3>
            </div>
            <div className="uprofile-medical-grid">
              <div className="uprofile-medical-item">
                <FaIdCard className="uprofile-medical-icon blood" />
                <div>
                  <span className="uprofile-medical-label">Blood Type</span>
                  <span className="uprofile-medical-value">{user.bloodType}</span>
                </div>
              </div>
              
              <div className="uprofile-medical-item">
                <FaVenusMars className="uprofile-medical-icon gender" />
                <div>
                  <span className="uprofile-medical-label">Gender</span>
                  <span className="uprofile-medical-value">{user.gender}</span>
                </div>
              </div>
              
              <div className="uprofile-medical-item">
                <FaHeartbeat className="uprofile-medical-icon heart" />
                <div>
                  <span className="uprofile-medical-label">Allergies</span>
                  <span className="uprofile-medical-value">None known</span>
                </div>
              </div>
              
              <div className="uprofile-medical-item">
                <FaPills className="uprofile-medical-icon pills" />
                <div>
                  <span className="uprofile-medical-label">Medications</span>
                  <span className="uprofile-medical-value">None</span>
                </div>
              </div>
            </div>
          </div>

          {/* Insurance Information */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Insurance Details</h3>
            </div>
            <div className="uprofile-insurance">
              <div className="uprofile-insurance-row">
                <span>Provider</span>
                <strong>{user.insuranceProvider}</strong>
              </div>
              <div className="uprofile-insurance-row">
                <span>Policy Number</span>
                <strong>{user.insuranceNumber}</strong>
              </div>
              <div className="uprofile-insurance-row">
                <span>Coverage</span>
                <strong>80% - Dental</strong>
              </div>
              <div className="uprofile-insurance-row">
                <span>Valid Until</span>
                <strong>Dec 2024</strong>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Emergency Contact</h3>
            </div>
            <div className="uprofile-emergency">
              <div className="uprofile-emergency-item">
                <span>Name</span>
                <strong>{user.emergencyContact.name}</strong>
              </div>
              <div className="uprofile-emergency-item">
                <span>Relation</span>
                <strong>{user.emergencyContact.relation}</strong>
              </div>
              <div className="uprofile-emergency-item">
                <span>Phone</span>
                <strong>{user.emergencyContact.phone}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Activity & Appointments */}
        <div className="uprofile-right">
          {/* Next Appointment Card */}
          <div className="uprofile-card highlight">
            <div className="uprofile-card-header">
              <h3>Next Appointment</h3>
              <Link to="#" className="uprofile-view-all">View All</Link>
            </div>
            <div className="uprofile-next-appointment">
              <div className="uprofile-appointment-date">
                <span className="uprofile-date-day">25</span>
                <span className="uprofile-date-month">MAR</span>
              </div>
              <div className="uprofile-appointment-details">
                <h4>Teeth Cleaning</h4>
                <p><FaClock /> 10:30 AM</p>
                <p><FaUserCircle /> Dr. Sinan Ahmed</p>
              </div>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Upcoming Appointments</h3>
              <Link to="#" className="uprofile-view-all">View All</Link>
            </div>
            <div className="uprofile-appointments-list">
              {upcomingAppointments.map((app, index) => (
                <div key={index} className="uprofile-appointment-row">
                  <div className="uprofile-appointment-date-sm">
                    <span className="uprofile-sm-day">{app.date.split(' ')[1]}</span>
                    <span className="uprofile-sm-month">{app.date.split(' ')[0]}</span>
                  </div>
                  <div className="uprofile-appointment-info">
                    <span className="uprofile-appointment-service">{app.service}</span>
                    <span className="uprofile-appointment-time">{app.time}</span>
                    <span className="uprofile-appointment-doctor">{app.doctor}</span>
                  </div>
                  <button className="uprofile-appointment-action">Details</button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Recent Invoices</h3>
              <Link to="#" className="uprofile-view-all">View All</Link>
            </div>
            <div className="uprofile-invoices-list">
              {recentInvoices.map((invoice, index) => (
                <div key={index} className="uprofile-invoice-row">
                  <div className="uprofile-invoice-info">
                    <span className="uprofile-invoice-service">{invoice.service}</span>
                    <span className="uprofile-invoice-date">{invoice.date}</span>
                  </div>
                  <div className="uprofile-invoice-right">
                    <span className="uprofile-invoice-amount">{invoice.amount}</span>
                    <span className="uprofile-invoice-status paid">{invoice.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="uprofile-card">
            <div className="uprofile-card-header">
              <h3>Recent Activity</h3>
            </div>
            <div className="uprofile-timeline">
              <div className="uprofile-timeline-item">
                <div className="uprofile-timeline-dot blue"></div>
                <div className="uprofile-timeline-content">
                  <p>Appointment completed - Teeth Cleaning</p>
                  <span>2 days ago</span>
                </div>
              </div>
              <div className="uprofile-timeline-item">
                <div className="uprofile-timeline-dot green"></div>
                <div className="uprofile-timeline-content">
                  <p>Payment received - $150.00</p>
                  <span>2 days ago</span>
                </div>
              </div>
              <div className="uprofile-timeline-item">
                <div className="uprofile-timeline-dot purple"></div>
                <div className="uprofile-timeline-content">
                  <p>Prescription uploaded</p>
                  <span>5 days ago</span>
                </div>
              </div>
              <div className="uprofile-timeline-item">
                <div className="uprofile-timeline-dot orange"></div>
                <div className="uprofile-timeline-content">
                  <p>X-Ray results available</p>
                  <span>1 week ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="uprofile-actions-bar">
        <Link to="#" className="uprofile-action-btn primary">
          <FaCalendarAlt /> Book Appointment
        </Link>
        <Link to="#" className="uprofile-action-btn">
          <FaEnvelope /> Messages
        </Link>
        <Link to="#" className="uprofile-action-btn">
          <FaFileInvoice /> Medical Records
        </Link>
        <Link to="#" className="uprofile-action-btn">
          <FaCreditCard /> Payments
        </Link>
        <Link to="#" className="uprofile-action-btn">
          <FaShieldAlt /> Settings
        </Link>
      </div>
    </div>
  );
};

export default UserProfilePage;