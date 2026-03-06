import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserMd,  FaEnvelope,  FaPhoneAlt, FaMapMarkerAlt,  FaBirthdayCake, FaVenusMars,  FaIdCard,
  FaMoneyBillWave,FaGraduationCap, FaBriefcase, FaStar,  FaAward, FaClock, FaEdit, FaStethoscope,
  FaTrophy, FaCertificate, FaLanguage, FaUsers, FaTooth, FaSignOutAlt, FaCalendarAlt, FaCog,
  FaSave, FaTimes, FaCheckCircle} from 'react-icons/fa';
import './DoctorProfile.css';

const DoctorProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ==================== بيانات الدكتور ====================
  const [doctor, setDoctor] = useState({
    personal: {
      firstName: 'Mohamad',
      lastName: 'Ali',
      fullName: 'Dr. Mohamad Ali',
      email: 'dr.mohamad@clinic.com',
      phone: '+963 987 654 321',
      dateOfBirth: '1980-03-12',
      gender: 'Male',
      address: '123 Medical Street, Damascus, Syria',
      bio: 'Specialist in dental implants and cosmetic dentistry with over 15 years of experience. Committed to providing pain-free, high-quality dental care.'
    },
    professional: {
      specialty: 'Implantology & Cosmetic Dentistry',
      license: 'SYD-12345',
      experience: '15 years',
      education: [
        'PhD in Dental Surgery - Damascus University (2008)',
        'Masters in Implantology - Cairo University (2012)',
        'Advanced Cosmetic Dentistry - Harvard University (2015)'
      ],
      certifications: [
        'American Board of Dental Implants',
        'European Academy of Esthetic Dentistry',
        'International Congress of Oral Implantologists'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)', 'French (Intermediate)']
    },
    workInfo: {
      hospital: 'Dr. Mohamad Dental Clinic',
      department: 'Implantology Department',
      workingHours: 'Monday - Friday: 9:00 AM - 5:00 PM',
      consultationFee: '$150',
      joinedDate: 'January 2010',
      employeeId: 'DOC001'
    },
    stats: {
      totalPatients: 1247,
      totalAppointments: 3250,
      rating: 4.9,
      reviews: 528,
      successRate: '98%',
      experienceYears: 15
    },
    avatar: 'https://ui-avatars.com/api/?name=Dr.+Mohamad+Ali&background=2563eb&color=fff&size=200'
  });

  // ==================== نسخة للتحرير ====================
  const [editForm, setEditForm] = useState({
    firstName: doctor.personal.firstName,
    lastName: doctor.personal.lastName,
    email: doctor.personal.email,
    phone: doctor.personal.phone,
    dateOfBirth: doctor.personal.dateOfBirth,
    gender: doctor.personal.gender,
    address: doctor.personal.address,
    bio: doctor.personal.bio,
    specialty: doctor.professional.specialty,
    license: doctor.professional.license,
    experience: doctor.professional.experience,
    hospital: doctor.workInfo.hospital,
    department: doctor.workInfo.department,
    workingHours: doctor.workInfo.workingHours,
    consultationFee: doctor.workInfo.consultationFee
  });

  // ==================== دوال التعديل ====================
  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm({
      ...editForm,
      [name]: value
    });
  };

  const handleSaveEdit = () => {
    // تحديث بيانات الدكتور
    setDoctor({
      ...doctor,
      personal: {
        ...doctor.personal,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        fullName: `Dr. ${editForm.firstName} ${editForm.lastName}`,
        email: editForm.email,
        phone: editForm.phone,
        dateOfBirth: editForm.dateOfBirth,
        gender: editForm.gender,
        address: editForm.address,
        bio: editForm.bio
      },
      professional: {
        ...doctor.professional,
        specialty: editForm.specialty,
        license: editForm.license,
        experience: editForm.experience
      },
      workInfo: {
        ...doctor.workInfo,
        hospital: editForm.hospital,
        department: editForm.department,
        workingHours: editForm.workingHours,
        consultationFee: editForm.consultationFee
      }
    });

    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="doc-profile">
      {/* Success Message */}
      {showSuccess && (
        <div className="doc-success-message">
          <FaCheckCircle className="doc-success-icon" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {/* ===== Edit Modal ===== */}
      {isEditing && (
        <div className="doc-modal-overlay">
          <div className="doc-modal">
            <div className="doc-modal-header">
              <h2>Edit Profile</h2>
              <button onClick={handleCancelEdit} className="doc-modal-close">
                <FaTimes />
              </button>
            </div>
            
            <div className="doc-modal-body">
              <div className="doc-edit-section">
                <h3>Personal Information</h3>
                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={editForm.firstName}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={editForm.lastName}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                </div>

                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                </div>

                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={editForm.dateOfBirth}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={editForm.gender}
                      onChange={handleInputChange}
                      className="doc-edit-select"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="doc-edit-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={editForm.address}
                    onChange={handleInputChange}
                    className="doc-edit-input"
                  />
                </div>

                <div className="doc-edit-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    rows="3"
                    value={editForm.bio}
                    onChange={handleInputChange}
                    className="doc-edit-textarea"
                  />
                </div>
              </div>

              <div className="doc-edit-section">
                <h3>Professional Information</h3>
                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>Specialty</label>
                    <input
                      type="text"
                      name="specialty"
                      value={editForm.specialty}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>License Number</label>
                    <input
                      type="text"
                      name="license"
                      value={editForm.license}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                </div>

                <div className="doc-edit-group">
                  <label>Experience</label>
                  <input
                    type="text"
                    name="experience"
                    value={editForm.experience}
                    onChange={handleInputChange}
                    className="doc-edit-input"
                  />
                </div>
              </div>

              <div className="doc-edit-section">
                <h3>Work Information</h3>
                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>Hospital/Clinic</label>
                    <input
                      type="text"
                      name="hospital"
                      value={editForm.hospital}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>Department</label>
                    <input
                      type="text"
                      name="department"
                      value={editForm.department}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                </div>

                <div className="doc-edit-row">
                  <div className="doc-edit-group">
                    <label>Working Hours</label>
                    <input
                      type="text"
                      name="workingHours"
                      value={editForm.workingHours}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                  <div className="doc-edit-group">
                    <label>Consultation Fee</label>
                    <input
                      type="text"
                      name="consultationFee"
                      value={editForm.consultationFee}
                      onChange={handleInputChange}
                      className="doc-edit-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="doc-modal-footer">
              <button onClick={handleCancelEdit} className="doc-modal-cancel">
                Cancel
              </button>
              <button onClick={handleSaveEdit} className="doc-modal-save">
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Profile Header ===== */}
      <div className="doc-profile-header">
        <div className="doc-cover-photo"></div>
        
        <div className="doc-profile-header-content">
          <div className="doc-avatar-wrapper">
            <img 
              src={doctor.avatar} 
              alt={doctor.personal.fullName} 
              className="doc-avatar"
            />
          </div>
          
          <div className="doc-header-info">
            <h1 className="doc-name">{doctor.personal.fullName}</h1>
            <p className="doc-specialty">{doctor.professional.specialty}</p>
            
            <div className="doc-rating-badge">
              <FaStar className="doc-star-icon" />
              <span className="doc-rating">{doctor.stats.rating}</span>
              <span className="doc-reviews">({doctor.stats.reviews} reviews)</span>
            </div>
          </div>
          
          <button onClick={handleEditClick} className="doc-edit-profile-btn">
            <FaEdit /> Edit Profile
          </button>
        </div>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="doc-stats-grid">
        <div className="doc-stat-card">
          <FaUsers className="doc-stat-icon blue" />
          <div className="doc-stat-info">
            <span className="doc-stat-value">{doctor.stats.totalPatients}</span>
            <span className="doc-stat-label">Patients</span>
          </div>
        </div>
        
        <div className="doc-stat-card">
          <FaCalendarAlt className="doc-stat-icon green" />
          <div className="doc-stat-info">
            <span className="doc-stat-value">{doctor.stats.totalAppointments}</span>
            <span className="doc-stat-label">Appointments</span>
          </div>
        </div>
        
        <div className="doc-stat-card">
          <FaAward className="doc-stat-icon purple" />
          <div className="doc-stat-info">
            <span className="doc-stat-value">{doctor.stats.successRate}</span>
            <span className="doc-stat-label">Success Rate</span>
          </div>
        </div>
        
        <div className="doc-stat-card">
          <FaBriefcase className="doc-stat-icon orange" />
          <div className="doc-stat-info">
            <span className="doc-stat-value">{doctor.stats.experienceYears}+</span>
            <span className="doc-stat-label">Years</span>
          </div>
        </div>
      </div>

      {/* ===== Main Content Grid ===== */}
      <div className="doc-profile-grid">
        {/* Left Column */}
        <div className="doc-left-column">
          {/* About Section */}
          <div className="doc-card">
            <h3 className="doc-card-title">About Me</h3>
            <p className="doc-bio">{doctor.personal.bio}</p>
            
            <div className="doc-info-list">
              <div className="doc-info-item">
                <FaEnvelope className="doc-info-icon blue" />
                <div>
                  <span className="doc-info-label">Email</span>
                  <span className="doc-info-value">{doctor.personal.email}</span>
                </div>
              </div>
              
              <div className="doc-info-item">
                <FaPhoneAlt className="doc-info-icon green" />
                <div>
                  <span className="doc-info-label">Phone</span>
                  <span className="doc-info-value">{doctor.personal.phone}</span>
                </div>
              </div>
              
              <div className="doc-info-item">
                <FaMapMarkerAlt className="doc-info-icon red" />
                <div>
                  <span className="doc-info-label">Address</span>
                  <span className="doc-info-value">{doctor.personal.address}</span>
                </div>
              </div>
              
              <div className="doc-info-item">
                <FaBirthdayCake className="doc-info-icon purple" />
                <div>
                  <span className="doc-info-label">Date of Birth</span>
                  <span className="doc-info-value">
                    {new Date(doctor.personal.dateOfBirth).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              
              <div className="doc-info-item">
                <FaVenusMars className="doc-info-icon pink" />
                <div>
                  <span className="doc-info-label">Gender</span>
                  <span className="doc-info-value">{doctor.personal.gender}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Work Information */}
          <div className="doc-card">
            <h3 className="doc-card-title">Work Information</h3>
            
            <div className="doc-work-info">
              <div className="doc-work-item">
                <FaStethoscope className="doc-work-icon" />
                <div>
                  <span>Hospital</span>
                  <strong>{doctor.workInfo.hospital}</strong>
                </div>
              </div>
              
              <div className="doc-work-item">
                <FaBriefcase className="doc-work-icon" />
                <div>
                  <span>Department</span>
                  <strong>{doctor.workInfo.department}</strong>
                </div>
              </div>
              
              <div className="doc-work-item">
                <FaClock className="doc-work-icon" />
                <div>
                  <span>Working Hours</span>
                  <strong>{doctor.workInfo.workingHours}</strong>
                </div>
              </div>
              
              <div className="doc-work-item">
                <FaIdCard className="doc-work-icon" />
                <div>
                  <span>Employee ID</span>
                  <strong>{doctor.workInfo.employeeId}</strong>
                </div>
              </div>
              
              <div className="doc-work-item">
                <FaCalendarAlt className="doc-work-icon" />
                <div>
                  <span>Joined Date</span>
                  <strong>{doctor.workInfo.joinedDate}</strong>
                </div>
              </div>
              
              <div className="doc-work-item">
                <FaMoneyBillWave className="doc-work-icon" />
                <div>
                  <span>Consultation Fee</span>
                  <strong>{doctor.workInfo.consultationFee}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="doc-right-column">
          {/* Professional Details */}
          <div className="doc-card">
            <h3 className="doc-card-title">Professional Details</h3>
            
            <div className="doc-professional-item">
              <FaUserMd className="doc-professional-icon" />
              <div>
                <span>License Number</span>
                <strong>{doctor.professional.license}</strong>
              </div>
            </div>
            
            <div className="doc-professional-item">
              <FaTrophy className="doc-professional-icon" />
              <div>
                <span>Experience</span>
                <strong>{doctor.professional.experience}</strong>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="doc-card">
            <h3 className="doc-card-title">
              <FaGraduationCap className="doc-card-icon" /> Education
            </h3>
            
            <ul className="doc-list">
              {doctor.professional.education.map((edu, index) => (
                <li key={index} className="doc-list-item">
                  <FaGraduationCap className="doc-list-icon" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="doc-card">
            <h3 className="doc-card-title">
              <FaCertificate className="doc-card-icon" /> Certifications
            </h3>
            
            <ul className="doc-list">
              {doctor.professional.certifications.map((cert, index) => (
                <li key={index} className="doc-list-item">
                  <FaCertificate className="doc-list-icon" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="doc-card">
            <h3 className="doc-card-title">
              <FaLanguage className="doc-card-icon" /> Languages
            </h3>
            
            <ul className="doc-list">
              {doctor.professional.languages.map((lang, index) => (
                <li key={index} className="doc-list-item">
                  <FaLanguage className="doc-list-icon" />
                  <span>{lang}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div className="doc-card">
            <h3 className="doc-card-title">
              <FaTooth className="doc-card-icon" /> Specializations
            </h3>
            
            <div className="doc-specialties">
              <span className="doc-specialty-tag">Dental Implants</span>
              <span className="doc-specialty-tag">Cosmetic Dentistry</span>
              <span className="doc-specialty-tag">Root Canal</span>
              <span className="doc-specialty-tag">Teeth Whitening</span>
              <span className="doc-specialty-tag">Orthodontics</span>
              <span className="doc-specialty-tag">Pediatric Dentistry</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Quick Actions ===== */}
      <div className="doc-quick-actions">
        <Link to="/doctor/dashboard" className="doc-quick-action">
          <FaBriefcase /> Back to Dashboard
        </Link>
        <Link to="#" className="doc-quick-action">
          <FaCog /> Settings
        </Link>
        <Link to="#" className="doc-quick-action logout">
          <FaSignOutAlt /> Logout
        </Link>
      </div>
    </div>
  );
};

export default DoctorProfile;