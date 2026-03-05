import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTooth, 
  FaCalendarAlt, 
  FaClock, 
  FaUserMd, 
  FaFileMedical,
  FaCreditCard,
  FaBell,
  FaCog,
  FaHistory,
  FaStar,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';
import { 
  Calendar, 
  Clock, 
  Activity, 
  CheckCircle, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import './UserDashboard.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // بيانات المستخدم
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+963 987 654 321',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff&size=128',
    memberSince: 'January 2024',
    totalVisits: 8,
    nextAppointment: '2024-03-25T10:30:00'
  };

  // المواعيد القادمة
  const upcomingAppointments = [
    {
      id: 1,
      date: '2024-03-25',
      time: '10:30 AM',
      doctor: 'Dr. Sinan Ahmed',
      service: 'Teeth Cleaning',
      status: 'confirmed'
    },
    {
      id: 2,
      date: '2024-04-02',
      time: '02:15 PM',
      doctor: 'Dr. Sarah Khalil',
      service: 'Root Canal',
      status: 'pending'
    }
  ];

  // تاريخ المواعيد السابقة
  const appointmentHistory = [
    {
      id: 101,
      date: '2024-02-15',
      doctor: 'Dr. Sinan Ahmed',
      service: 'Check-up',
      amount: '$150',
      status: 'completed'
    },
    {
      id: 102,
      date: '2024-01-20',
      doctor: 'Dr. Mahmoud Ali',
      service: 'Filling',
      amount: '$200',
      status: 'completed'
    },
    {
      id: 103,
      date: '2023-12-05',
      doctor: 'Dr. Layla Hassan',
      service: 'Cleaning',
      amount: '$120',
      status: 'completed'
    }
  ];

  // الإشعارات
  const notifications = [
    {
      id: 1,
      title: 'Appointment Reminder',
      message: 'Your appointment is tomorrow at 10:30 AM',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      title: 'Payment Confirmed',
      message: 'Your payment of $150 has been processed',
      time: '2 days ago',
      read: true
    },
    {
      id: 3,
      title: 'Prescription Ready',
      message: 'Your prescription is ready for pickup',
      time: '3 days ago',
      read: true
    }
  ];

  const tips = [
    'Brush your teeth twice a day',
    'Floss daily to remove plaque',
    'Avoid sugary foods and drinks',
    'Visit us every 6 months for check-up'
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'confirmed': return 'status-confirmed';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      default: return '';
    }
  };

  return (
    <div className="user-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <div className="header-title">
              <h1>Welcome back, {user.name}!</h1>
              <p>Member since {user.memberSince}</p>
            </div>
            <div className="header-actions">
              <button className="notification-btn">
                <FaBell />
                <span className="notification-badge">3</span>
              </button>
              <Link to="#" className="profile-link">
                <img src={user.avatar} alt={user.name} className="header-avatar" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <FaCalendarAlt />
            </div>
            <div className="stat-info">
              <span className="stat-value">{upcomingAppointments.length}</span>
              <span className="stat-label">Upcoming</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon green">
              <FaHistory />
            </div>
            <div className="stat-info">
              <span className="stat-value">{user.totalVisits}</span>
              <span className="stat-label">Total Visits</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon purple">
              <FaUserMd />
            </div>
            <div className="stat-info">
              <span className="stat-value">4</span>
              <span className="stat-label">Doctors</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon orange">
              <FaStar />
            </div>
            <div className="stat-info">
              <span className="stat-value">4.8</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments
          </button>
          <button 
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
          <button 
            className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <div className="overview-grid">
                {/* Upcoming Appointments */}
                <div className="overview-card">
                  <div className="card-header">
                    <h3>Upcoming Appointments</h3>
                    <Link to="#" className="view-all">
                      Book New <ArrowRight size={16} />
                    </Link>
                  </div>
                  
                  {upcomingAppointments.length > 0 ? (
                    <div className="appointments-list">
                      {upcomingAppointments.map(app => (
                        <div key={app.id} className="appointment-item">
                          <div className="appointment-date">
                            <span className="date-day">{new Date(app.date).getDate()}</span>
                            <span className="date-month">
                              {new Date(app.date).toLocaleString('en-US', { month: 'short' })}
                            </span>
                          </div>
                          <div className="appointment-details">
                            <h4>{app.service}</h4>
                            <p>{app.doctor}</p>
                            <div className="appointment-meta">
                              <span><FaClock size={12} /> {app.time}</span>
                              <span className={`status-badge ${getStatusClass(app.status)}`}>
                                {app.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="empty-state">No upcoming appointments</p>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="overview-card">
                  <h3>Quick Actions</h3>
                  <div className="quick-actions">
                    <Link to="#" className="quick-action">
                      <FaCalendarAlt className="action-icon blue" />
                      <span>Book Appointment</span>
                    </Link>
                    <Link to="#" className="quick-action">
                      <FaFileMedical className="action-icon green" />
                      <span>Medical Records</span>
                    </Link>
                    <Link to="#" className="quick-action">
                      <FaCreditCard className="action-icon purple" />
                      <span>Payments</span>
                    </Link>
                    <Link to="#" className="quick-action">
                      <FaCog className="action-icon orange" />
                      <span>Settings</span>
                    </Link>
                  </div>
                </div>

                {/* Dental Tips */}
                <div className="overview-card">
                  <h3>Dental Care Tips</h3>
                  <ul className="tips-list">
                    {tips.map((tip, index) => (
                      <li key={index}>
                        <CheckCircle className="tip-icon" size={16} />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recent Notifications */}
                <div className="overview-card">
                  <div className="card-header">
                    <h3>Recent Notifications</h3>
                    <Link to="#" className="view-all">
                      View All
                    </Link>
                  </div>
                  
                  <div className="notifications-list">
                    {notifications.slice(0, 2).map(notif => (
                      <div key={notif.id} className={`notification-item ${!notif.read ? 'unread' : ''}`}>
                        <div className="notification-content">
                          <h4>{notif.title}</h4>
                          <p>{notif.message}</p>
                          <span className="notification-time">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="appointments-tab">
              <div className="tab-header">
                <h2>My Appointments</h2>
                <Link to="#" className="book-btn">
                  <FaCalendarAlt /> Book New Appointment
                </Link>
              </div>
              
              <div className="appointments-table">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Doctor</th>
                      <th>Service</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingAppointments.map(app => (
                      <tr key={app.id}>
                        <td>{formatDate(app.date)}</td>
                        <td>{app.time}</td>
                        <td>{app.doctor}</td>
                        <td>{app.service}</td>
                        <td>
                          <span className={`status-badge ${getStatusClass(app.status)}`}>
                            {app.status}
                          </span>
                        </td>
                        <td>
                          <button className="action-btn">Reschedule</button>
                          <button className="action-btn cancel">Cancel</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="history-tab">
              <h2>Appointment History</h2>
              
              <div className="history-timeline">
                {appointmentHistory.map(record => (
                  <div key={record.id} className="history-item">
                    <div className="history-date">
                      <span className="date-badge">{formatDate(record.date)}</span>
                    </div>
                    <div className="history-card">
                      <div className="history-header">
                        <h3>{record.service}</h3>
                        <span className="status-badge status-completed">Completed</span>
                      </div>
                      <p className="history-doctor">{record.doctor}</p>
                      <div className="history-footer">
                        <span className="history-amount">{record.amount}</span>
                        <button className="details-btn">View Details</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="notifications-tab">
              <div className="tab-header">
                <h2>Notifications</h2>
                <button className="mark-read">Mark all as read</button>
              </div>
              
              <div className="all-notifications">
                {notifications.map(notif => (
                  <div key={notif.id} className={`notification-full ${!notif.read ? 'unread' : ''}`}>
                    <div className="notification-icon">
                      {!notif.read ? <AlertCircle className="alert-icon" /> : <CheckCircle className="check-icon" />}
                    </div>
                    <div className="notification-content">
                      <h4>{notif.title}</h4>
                      <p>{notif.message}</p>
                      <span className="notification-time">{notif.time}</span>
                    </div>
                    {!notif.read && <span className="new-badge">New</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="contact-section">
          <h3>Need Help?</h3>
          <div className="contact-info">
            <div className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <div>
                <span>Call us</span>
                <strong>+963 987 654 321</strong>
              </div>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <span>Email us</span>
                <strong>support@dr-sinan.com</strong>
              </div>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <span>Visit us</span>
                <strong>123 Main Street, Damascus</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;