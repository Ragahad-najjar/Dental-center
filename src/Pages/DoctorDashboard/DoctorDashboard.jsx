import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCalendarAlt, FaClock, FaUserMd, FaTooth, FaCheckCircle, FaTimesCircle, 
  FaBell, FaChartLine, FaUsers, FaEye, FaCog, FaCalendarCheck, 
  FaMoneyBillWave, FaStar, FaUserCircle, FaSignOutAlt, FaClipboardList,
  FaAmbulance, FaHospital, FaAward, FaSmile, FaDollarSign
} from 'react-icons/fa';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
  // إحصائيات اليوم
  const todayStats = {
    total: 8,
    completed: 3,
    pending: 4,
    cancelled: 1
  };

  // ==================== إحصائيات سريعة ====================
  const stats = [
    { 
      icon: <FaCalendarCheck />, 
      value: todayStats.total, 
      label: "Today's Appointments", 
      color: 'blue',
      change: '+2 from yesterday'
    },
    { 
      icon: <FaUsers />, 
      value: '1,247', 
      label: 'Total Patients', 
      color: 'green',
      change: '+58 this month'
    },
    { 
      icon: <FaClock />, 
      value: todayStats.pending, 
      label: 'Pending Approvals', 
      color: 'orange',
      change: 'Need attention'
    },
    { 
      icon: <FaChartLine />, 
      value: '98%', 
      label: 'Satisfaction Rate', 
      color: 'purple',
      change: '+2% this month'
    }
  ];

  // المواعيد القادمة (للعرض السريع)
  const upcomingAppointments = [
    {
      id: 1,
      patientName: 'John Doe',
      time: '09:00 AM',
      service: 'Teeth Cleaning',
      status: 'confirmed'
    },
    {
      id: 2,
      patientName: 'Sarah Smith',
      time: '10:30 AM',
      service: 'Root Canal',
      status: 'confirmed'
    },
    {
      id: 3,
      patientName: 'Mike Johnson',
      time: '02:00 PM',
      service: 'Dental Implant',
      status: 'pending'
    }
  ];

  // آخر النشاطات
  const recentActivities = [
    {
      id: 1,
      action: 'New appointment booked',
      patient: 'Emma Wilson',
      time: '5 minutes ago',
      type: 'booking'
    },
    {
      id: 2,
      action: 'Appointment completed',
      patient: 'Robert Brown',
      time: '1 hour ago',
      type: 'completed'
    },
    {
      id: 3,
      action: 'Prescription sent',
      patient: 'Lisa Anderson',
      time: '2 hours ago',
      type: 'prescription'
    },
    {
      id: 4,
      action: 'Payment received',
      patient: 'David Miller',
      time: '3 hours ago',
      type: 'payment'
    }
  ];

  // إحصائيات الخدمات
  const serviceStats = [
    { name: 'Teeth Cleaning', count: 156, revenue: '$23,400', color: 'blue' },
    { name: 'Root Canal', count: 89, revenue: '$44,500', color: 'green' },
    { name: 'Dental Implants', count: 45, revenue: '$67,500', color: 'purple' },
    { name: 'Teeth Whitening', count: 234, revenue: '$18,720', color: 'orange' }
  ];

  return (
    <div className="drd-dashboard">
      {/* ===== Header ===== */}
      <div className="drd-header">
        <div className="drd-header-content">
          <div>
            <h1 className="drd-header-title">Welcome back, Dr. Sinan</h1>
            <p className="drd-header-date">{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
          </div>
          
          <div className="drd-header-right">
            <button className="drd-notification-btn">
              <FaBell />
              <span className="drd-notification-badge">5</span>
            </button>
            
            <Link to="/Doctor/profile" className="drd-profile-link">
              <img 
                src="https://ui-avatars.com/api/?name=Dr.+Sinan&background=2563eb&color=fff&size=40" 
                alt="Dr. Sinan" 
                className="drd-header-avatar"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* ===== Stats Grid ===== */}
      <div className="drd-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`drd-stat-card ${stat.color}`}>
            <div className="drd-stat-icon">{stat.icon}</div>
            <div className="drd-stat-content">
              <div>
                <span className="drd-stat-value">{stat.value}</span>
                <span className="drd-stat-label">{stat.label}</span>
              </div>
              <span className="drd-stat-change">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Main Grid ===== */}
      <div className="drd-main-grid">
        {/* Left Column */}
        <div className="drd-left-col">
          {/* Today's Schedule Preview */}
          <div className="drd-card">
            <div className="drd-card-header">
              <h3>
                <FaClock className="drd-card-icon" />
                Today's Schedule
              </h3>
              <Link to="/Doctor/schedule" className="drd-view-all">View Full Schedule</Link>
            </div>
            
            <div className="drd-schedule-stats">
              <div className="drd-schedule-stat">
                <span className="drd-stat-dot blue"></span>
                <span>Completed: {todayStats.completed}</span>
              </div>
              <div className="drd-schedule-stat">
                <span className="drd-stat-dot orange"></span>
                <span>Pending: {todayStats.pending}</span>
              </div>
              <div className="drd-schedule-stat">
                <span className="drd-stat-dot red"></span>
                <span>Cancelled: {todayStats.cancelled}</span>
              </div>
            </div>

            <div className="drd-upcoming-list">
              {upcomingAppointments.map(app => (
                <div key={app.id} className="drd-upcoming-item">
                  <div className="drd-upcoming-time">
                    <FaClock className="drd-time-icon" />
                    <span>{app.time}</span>
                  </div>
                  <div className="drd-upcoming-info">
                    <h4>{app.patientName}</h4>
                    <p>{app.service}</p>
                  </div>
                  <span className={`drd-status-badge ${app.status}`}>
                    {app.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>

            <Link to="#" className="drd-card-btn">
              Manage Appointments
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="drd-card">
            <h3>Quick Actions</h3>
            <div className="drd-quick-actions-grid">
              <Link to="#" className="drd-quick-action">
                <FaCalendarAlt className="drd-quick-icon blue" />
                <span>New Appointment</span>
              </Link>
              <Link to="#" className="drd-quick-action">
                <FaUsers className="drd-quick-icon green" />
                <span>View Patients</span>
              </Link>
              <Link to="#" className="drd-quick-action">
                <FaClipboardList className="drd-quick-icon purple" />
                <span>Write Prescription</span>
              </Link>
              <Link to="#" className="drd-quick-action">
                <FaDollarSign className="drd-quick-icon orange" />
                <span>Create Invoice</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="drd-right-col">
          {/* Recent Activity */}
          <div className="drd-card">
            <div className="drd-card-header">
              <h3>
                <FaBell className="drd-card-icon" />
                Recent Activity
              </h3>
            </div>
            
            <div className="drd-activity-list">
              {recentActivities.map(activity => (
                <div key={activity.id} className="drd-activity-item">
                  <div className={`drd-activity-dot ${activity.type}`}></div>
                  <div className="drd-activity-content">
                    <p>
                      <strong>{activity.action}</strong> for {activity.patient}
                    </p>
                    <span className="drd-activity-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services Overview */}
          <div className="drd-card">
            <div className="drd-card-header">
              <h3>
                <FaTooth className="drd-card-icon" />
                Services Overview
              </h3>
              <Link to="#" className="drd-view-all">Manage Services</Link>
            </div>

            <div className="drd-services-list">
              {serviceStats.map((service, index) => (
                <div key={index} className="drd-service-item">
                  <div className="drd-service-info">
                    <span className={`drd-service-dot ${service.color}`}></span>
                    <span className="drd-service-name">{service.name}</span>
                  </div>
                  <div className="drd-service-numbers">
                    <span className="drd-service-count">{service.count}</span>
                    <span className="drd-service-revenue">{service.revenue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="drd-card">
            <h3>Performance Metrics</h3>
            <div className="drd-metrics-grid">
              <div className="drd-metric">
                <FaStar className="drd-metric-icon yellow" />
                <div>
                  <span className="drd-metric-value">4.9</span>
                  <span className="drd-metric-label">Rating</span>
                </div>
              </div>
              <div className="drd-metric">
                <FaAward className="drd-metric-icon purple" />
                <div>
                  <span className="drd-metric-value">98%</span>
                  <span className="drd-metric-label">Success</span>
                </div>
              </div>
              <div className="drd-metric">
                <FaSmile className="drd-metric-icon green" />
                <div>
                  <span className="drd-metric-value">1,247</span>
                  <span className="drd-metric-label">Patients</span>
                </div>
              </div>
              <div className="drd-metric">
                <FaMoneyBillWave className="drd-metric-icon blue" />
                <div>
                  <span className="drd-metric-value">$45.2K</span>
                  <span className="drd-metric-label">Revenue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Quick Actions Bar ===== */}
      <div className="drd-quick-bar">
        <Link to="#" className="drd-bar-action">
          <FaUserCircle /> Profile
        </Link>
        <Link to="#" className="drd-bar-action">
          <FaCog /> Settings
        </Link>
        <Link to="#" className="drd-bar-action logout">
          <FaSignOutAlt /> Logout
        </Link>
      </div>
    </div>
  );
};

export default DoctorDashboard;