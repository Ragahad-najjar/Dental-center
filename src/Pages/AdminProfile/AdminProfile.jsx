import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt ,
  FaUserCircle,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaBirthdayCake,
  FaVenusMars,
  FaIdCard,
  FaBriefcase,
  FaClock,
  FaEdit,
  FaCamera,
  FaCog,
  FaSignOutAlt,
  FaSave,
  FaTimes,
  FaCheckCircle,
  FaShieldAlt,
  FaGlobe,
  FaLanguage,
  FaBell,
  FaMoon,
  FaSun,
  FaKey,
  FaHistory,
  FaLaptop,
  FaMobile,
  FaLock
} from 'react-icons/fa';
import './AdminProfile.css';

const AdminProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  // ==================== بيانات الأدمن ====================
  const [admin, setAdmin] = useState({
    personal: {
      firstName: 'Admin',
      lastName: 'User',
      fullName: 'Admin User',
      email: 'admin@clinic.com',
      phone: '+963 987 654 321',
      dateOfBirth: '1985-06-15',
      gender: 'Male',
      address: '123 Admin Street, Damascus, Syria',
      bio: 'System administrator with over 10 years of experience in healthcare management. Responsible for overseeing clinic operations, user management, and system security.'
    },
    professional: {
      role: 'System Administrator',
      department: 'IT & Administration',
      employeeId: 'ADM001',
      joinDate: '2020-01-15',
      permissions: 'Full Access',
      reportsTo: 'Board of Directors'
    },
    security: {
      lastLogin: '2024-03-27 09:30 AM',
      lastPasswordChange: '2024-02-15',
      twoFactorEnabled: true,
      loginHistory: [
        { date: '2024-03-27', time: '09:30 AM', device: 'Chrome on Windows', location: 'Damascus, Syria', ip: '192.168.1.1' },
        { date: '2024-03-26', time: '08:45 AM', device: 'Safari on iPhone', location: 'Damascus, Syria', ip: '192.168.1.2' },
        { date: '2024-03-25', time: '10:15 AM', device: 'Firefox on Mac', location: 'Damascus, Syria', ip: '192.168.1.3' }
      ]
    },
    preferences: {
      language: 'English',
      theme: 'light',
      notifications: true,
      emailAlerts: true,
      twoFactorAuth: true
    },
    stats: {
      totalUsers: 2547,
      totalDoctors: 18,
      totalAppointments: 12450,
      systemUptime: '99.9%',
      pendingRequests: 3
    },
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=2563eb&color=fff&size=200'
  });

  // ==================== نسخة للتحرير ====================
  const [editForm, setEditForm] = useState({
    firstName: admin.personal.firstName,
    lastName: admin.personal.lastName,
    email: admin.personal.email,
    phone: admin.personal.phone,
    dateOfBirth: admin.personal.dateOfBirth,
    gender: admin.personal.gender,
    address: admin.personal.address,
    bio: admin.personal.bio
  });

  // ==================== إحصائيات سريعة ====================
  const stats = [
    {
      title: 'Total Users',
      value: admin.stats.totalUsers,
      icon: <FaUserCircle />,
      color: 'blue'
    },
    {
      title: 'Total Doctors',
      value: admin.stats.totalDoctors,
      icon: <FaBriefcase />,
      color: 'green'
    },
    {
      title: 'Total Appointments',
      value: admin.stats.totalAppointments,
      icon: <FaClock />,
      color: 'purple'
    },
    {
      title: 'System Uptime',
      value: admin.stats.systemUptime,
      icon: <FaShieldAlt />,
      color: 'orange'
    }
  ];

  // ==================== دوال التعديل ====================
  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditForm({
      firstName: admin.personal.firstName,
      lastName: admin.personal.lastName,
      email: admin.personal.email,
      phone: admin.personal.phone,
      dateOfBirth: admin.personal.dateOfBirth,
      gender: admin.personal.gender,
      address: admin.personal.address,
      bio: admin.personal.bio
    });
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
    setAdmin({
      ...admin,
      personal: {
        ...admin.personal,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        fullName: `${editForm.firstName} ${editForm.lastName}`,
        email: editForm.email,
        phone: editForm.phone,
        dateOfBirth: editForm.dateOfBirth,
        gender: editForm.gender,
        address: editForm.address,
        bio: editForm.bio
      }
    });

    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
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

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="aprof-page">
      {/* Success Message */}
      {showSuccess && (
        <div className="aprof-success-message">
          <FaCheckCircle className="aprof-success-icon" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {/* ===== Edit Modal ===== */}
      {isEditing && (
        <div className="aprof-modal-overlay">
          <div className="aprof-modal">
            <div className="aprof-modal-header">
              <h2>Edit Profile</h2>
              <button className="aprof-modal-close" onClick={handleCancelEdit}>
                <FaTimes />
              </button>
            </div>
            
            <div className="aprof-modal-body">
              <div className="aprof-edit-avatar-section">
                <img 
                  src={selectedAvatar || admin.avatar} 
                  alt={admin.personal.fullName} 
                  className="aprof-edit-avatar"
                />
                <label htmlFor="aprof-avatar-upload" className="aprof-edit-avatar-btn">
                  <FaCamera />
                  <input 
                    type="file" 
                    id="aprof-avatar-upload" 
                    accept="image/*" 
                    onChange={handleAvatarChange}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <div className="aprof-edit-form">
                <div className="aprof-edit-row">
                  <div className="aprof-edit-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={editForm.firstName}
                      onChange={handleInputChange}
                      className="aprof-edit-input"
                    />
                  </div>
                  <div className="aprof-edit-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={editForm.lastName}
                      onChange={handleInputChange}
                      className="aprof-edit-input"
                    />
                  </div>
                </div>

                <div className="aprof-edit-row">
                  <div className="aprof-edit-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleInputChange}
                      className="aprof-edit-input"
                    />
                  </div>
                  <div className="aprof-edit-group">
                    <label>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleInputChange}
                      className="aprof-edit-input"
                    />
                  </div>
                </div>

                <div className="aprof-edit-row">
                  <div className="aprof-edit-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={editForm.dateOfBirth}
                      onChange={handleInputChange}
                      className="aprof-edit-input"
                    />
                  </div>
                  <div className="aprof-edit-group">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={editForm.gender}
                      onChange={handleInputChange}
                      className="aprof-edit-select"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="aprof-edit-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={editForm.address}
                    onChange={handleInputChange}
                    className="aprof-edit-input"
                  />
                </div>

                <div className="aprof-edit-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    rows="3"
                    value={editForm.bio}
                    onChange={handleInputChange}
                    className="aprof-edit-textarea"
                  />
                </div>
              </div>
            </div>

            <div className="aprof-modal-footer">
              <button className="aprof-modal-cancel" onClick={handleCancelEdit}>
                Cancel
              </button>
              <button className="aprof-modal-save" onClick={handleSaveEdit}>
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Profile Header ===== */}
      <div className="aprof-header">
        <div className="aprof-cover">
          <div className="aprof-cover-overlay"></div>
        </div>

        <div className="aprof-header-content">
          <div className="aprof-avatar-wrapper">
            <img 
              src={selectedAvatar || admin.avatar} 
              alt={admin.personal.fullName} 
              className="aprof-avatar"
            />
            <button className="aprof-avatar-edit" onClick={handleEditClick}>
              <FaCamera />
            </button>
          </div>

          <div className="aprof-header-info">
            <h1 className="aprof-name">{admin.personal.fullName}</h1>
            <p className="aprof-role">{admin.professional.role}</p>
            <div className="aprof-badges">
              <span className="aprof-badge">
                <FaShieldAlt /> {admin.professional.permissions}
              </span>
              <span className="aprof-badge">
                <FaIdCard /> ID: {admin.professional.employeeId}
              </span>
            </div>
          </div>

          <button className="aprof-edit-btn" onClick={handleEditClick}>
            <FaEdit /> Edit Profile
          </button>
        </div>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="aprof-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`aprof-stat-card ${stat.color}`}>
            <div className="aprof-stat-icon">{stat.icon}</div>
            <div className="aprof-stat-info">
              <span className="aprof-stat-value">{stat.value}</span>
              <span className="aprof-stat-label">{stat.title}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Tabs Navigation ===== */}
      <div className="aprof-tabs">
        <button 
          className={`aprof-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <FaUserCircle /> Profile
        </button>
        <button 
          className={`aprof-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          <FaLock /> Security
        </button>
        <button 
          className={`aprof-tab-btn ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          <FaCog /> Preferences
        </button>
        <button 
          className={`aprof-tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          <FaHistory /> Activity
        </button>
      </div>

      {/* ===== Tab Content ===== */}
      <div className="aprof-tab-content">
        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="aprof-tab-pane">
            <div className="aprof-section">
              <h3>About Me</h3>
              <p className="aprof-bio">{admin.personal.bio}</p>
            </div>

            <div className="aprof-section">
              <h3>Personal Information</h3>
              <div className="aprof-info-grid">
                <div className="aprof-info-item">
                  <FaEnvelope className="aprof-info-icon blue" />
                  <div>
                    <span className="aprof-info-label">Email</span>
                    <span className="aprof-info-value">{admin.personal.email}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaPhoneAlt className="aprof-info-icon green" />
                  <div>
                    <span className="aprof-info-label">Phone</span>
                    <span className="aprof-info-value">{admin.personal.phone}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaBirthdayCake className="aprof-info-icon purple" />
                  <div>
                    <span className="aprof-info-label">Date of Birth</span>
                    <span className="aprof-info-value">{formatDate(admin.personal.dateOfBirth)}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaVenusMars className="aprof-info-icon pink" />
                  <div>
                    <span className="aprof-info-label">Gender</span>
                    <span className="aprof-info-value">{admin.personal.gender}</span>
                  </div>
                </div>

                <div className="aprof-info-item full-width">
                  <FaMapMarkerAlt className="aprof-info-icon orange" />
                  <div>
                    <span className="aprof-info-label">Address</span>
                    <span className="aprof-info-value">{admin.personal.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="aprof-section">
              <h3>Professional Information</h3>
              <div className="aprof-info-grid">
                <div className="aprof-info-item">
                  <FaBriefcase className="aprof-info-icon blue" />
                  <div>
                    <span className="aprof-info-label">Role</span>
                    <span className="aprof-info-value">{admin.professional.role}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaClock className="aprof-info-icon green" />
                  <div>
                    <span className="aprof-info-label">Department</span>
                    <span className="aprof-info-value">{admin.professional.department}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaIdCard className="aprof-info-icon purple" />
                  <div>
                    <span className="aprof-info-label">Employee ID</span>
                    <span className="aprof-info-value">{admin.professional.employeeId}</span>
                  </div>
                </div>

                <div className="aprof-info-item">
                  <FaCalendarAlt className="aprof-info-icon orange" />
                  <div>
                    <span className="aprof-info-label">Join Date</span>
                    <span className="aprof-info-value">{formatDate(admin.professional.joinDate)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="aprof-tab-pane">
            <div className="aprof-section">
              <h3>Security Settings</h3>
              
              <div className="aprof-security-grid">
                <div className="aprof-security-card">
                  <h4>Change Password</h4>
                  <div className="aprof-form-group">
                    <label>Current Password</label>
                    <input type="password" className="aprof-input" placeholder="Enter current password" />
                  </div>
                  <div className="aprof-form-group">
                    <label>New Password</label>
                    <input type="password" className="aprof-input" placeholder="Enter new password" />
                  </div>
                  <div className="aprof-form-group">
                    <label>Confirm Password</label>
                    <input type="password" className="aprof-input" placeholder="Confirm new password" />
                  </div>
                  <button className="aprof-security-btn">Update Password</button>
                </div>

                <div className="aprof-security-card">
                  <h4>Two-Factor Authentication</h4>
                  <p>Add an extra layer of security to your account</p>
                  <div className="aprof-toggle-item">
                    <span>Enable 2FA</span>
                    <label className="aprof-toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={admin.preferences.twoFactorAuth}
                        onChange={() => {}}
                      />
                      <span className="aprof-toggle-slider"></span>
                    </label>
                  </div>
                  <button className="aprof-security-btn small">Configure 2FA</button>
                </div>

                <div className="aprof-security-card">
                  <h4>Login Sessions</h4>
                  <div className="aprof-session-item">
                    <div>
                      <FaLaptop className="aprof-session-icon" />
                      <div>
                        <p>Current Session</p>
                        <span>Chrome on Windows</span>
                      </div>
                    </div>
                    <span className="aprof-session-badge active">Active</span>
                  </div>
                  <button className="aprof-security-btn small">Logout All Devices</button>
                </div>
              </div>
            </div>

            <div className="aprof-section">
              <h3>Login History</h3>
              <div className="aprof-history-list">
                {admin.security.loginHistory.map((login, index) => (
                  <div key={index} className="aprof-history-item">
                    <div className="aprof-history-icon">
                      {login.device.includes('iPhone') ? <FaMobile /> : <FaLaptop />}
                    </div>
                    <div className="aprof-history-details">
                      <p>{login.device}</p>
                      <span>{login.location} • {login.ip}</span>
                    </div>
                    <div className="aprof-history-time">
                      {login.date} {login.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="aprof-tab-pane">
            <div className="aprof-section">
              <h3>Preferences</h3>
              
              <div className="aprof-preferences-grid">
                <div className="aprof-preference-card">
                  <h4><FaLanguage /> Language</h4>
                  <select className="aprof-select">
                    <option>English</option>
                    <option>Arabic</option>
                    <option>French</option>
                  </select>
                </div>

                <div className="aprof-preference-card">
                  <h4><FaGlobe /> Theme</h4>
                  <div className="aprof-theme-options">
                    <button className="aprof-theme-btn active">
                      <FaSun /> Light
                    </button>
                    <button className="aprof-theme-btn">
                      <FaMoon /> Dark
                    </button>
                  </div>
                </div>

                <div className="aprof-preference-card full-width">
                  <h4><FaBell /> Notifications</h4>
                  
                  <div className="aprof-toggle-item">
                    <span>Email Notifications</span>
                    <label className="aprof-toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={admin.preferences.emailAlerts}
                        onChange={() => {}}
                      />
                      <span className="aprof-toggle-slider"></span>
                    </label>
                  </div>

                  <div className="aprof-toggle-item">
                    <span>Push Notifications</span>
                    <label className="aprof-toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={admin.preferences.notifications}
                        onChange={() => {}}
                      />
                      <span className="aprof-toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="aprof-tab-pane">
            <div className="aprof-section">
              <h3>Recent Activity</h3>
              
              <div className="aprof-activity-timeline">
                <div className="aprof-timeline-item">
                  <div className="aprof-timeline-dot blue"></div>
                  <div className="aprof-timeline-content">
                    <p>Added new doctor: Dr. Sarah Khalil</p>
                    <span>2 hours ago</span>
                  </div>
                </div>

                <div className="aprof-timeline-item">
                  <div className="aprof-timeline-dot green"></div>
                  <div className="aprof-timeline-content">
                    <p>Updated system settings</p>
                    <span>5 hours ago</span>
                  </div>
                </div>

                <div className="aprof-timeline-item">
                  <div className="aprof-timeline-dot purple"></div>
                  <div className="aprof-timeline-content">
                    <p>Generated monthly report</p>
                    <span>1 day ago</span>
                  </div>
                </div>

                <div className="aprof-timeline-item">
                  <div className="aprof-timeline-dot orange"></div>
                  <div className="aprof-timeline-content">
                    <p>Approved 5 new user registrations</p>
                    <span>2 days ago</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="aprof-section">
              <h3>System Status</h3>
              <div className="aprof-system-stats">
                <div className="aprof-system-stat">
                  <span>Database</span>
                  <span className="aprof-stat-status healthy">Healthy</span>
                </div>
                <div className="aprof-system-stat">
                  <span>API Server</span>
                  <span className="aprof-stat-status healthy">Operational</span>
                </div>
                <div className="aprof-system-stat">
                  <span>Storage</span>
                  <span className="aprof-stat-status warning">85% Used</span>
                </div>
                <div className="aprof-system-stat">
                  <span>Backup</span>
                  <span className="aprof-stat-status healthy">Completed</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===== Quick Actions ===== */}
      <div className="aprof-quick-actions">
        <Link to="#" className="aprof-quick-action">
          <FaBriefcase /> Back to Dashboard
        </Link>
        <Link to="#" className="aprof-quick-action">
          <FaCog /> Settings
        </Link>
        <Link to="#" className="aprof-quick-action logout">
          <FaSignOutAlt /> Logout
        </Link>
      </div>
    </div>
  );
};

export default AdminProfile;