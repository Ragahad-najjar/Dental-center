import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUsers, FaUserMd, FaCalendarAlt, FaMoneyBillWave, FaTooth, 
  FaStar, FaChartLine, FaBell, FaCog, 
  FaCheckCircle, FaClock, FaArrowUp, FaArrowDown,
  FaFileInvoice,  FaUserCog, FaShieldAlt,
  FaCalendarCheck,  FaPercent
} from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // ==================== إحصائيات رئيسية ====================
  const stats = [
    {
      id: 1,
      title: 'Total Users',
      value: '2,547',
      change: '+12%',
      trend: 'up',
      icon: <FaUsers />,
      color: 'blue'
    },
    {
      id: 2,
      title: 'Total Doctors',
      value: '18',
      change: '+2',
      trend: 'up',
      icon: <FaUserMd />,
      color: 'green'
    },
    {
      id: 3,
      title: "Today's Appointments",
      value: '42',
      change: '+8',
      trend: 'up',
      icon: <FaCalendarAlt />,
      color: 'purple'
    },
    {
      id: 4,
      title: 'Monthly Revenue',
      value: '$45,280',
      change: '+15%',
      trend: 'up',
      icon: <FaMoneyBillWave />,
      color: 'orange'
    },
    {
      id: 5,
      title: 'Total Services',
      value: '24',
      change: '+3',
      trend: 'up',
      icon: <FaTooth />,
      color: 'pink'
    },
    {
      id: 6,
      title: 'Patient Satisfaction',
      value: '98%',
      change: '+2%',
      trend: 'up',
      icon: <FaStar />,
      color: 'yellow'
    }
  ];

  // ==================== بيانات المستخدمين الجدد ====================
  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Patient', date: '2024-03-25', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Patient', date: '2024-03-24', avatar: 'https://ui-avatars.com/api/?name=Sarah+Smith&background=9333ea&color=fff' },
    { id: 3, name: 'Dr. Mike Johnson', email: 'dr.mike@clinic.com', role: 'Doctor', date: '2024-03-23', avatar: 'https://ui-avatars.com/api/?name=Dr.+Mike&background=16a34a&color=fff' },
    { id: 4, name: 'Emma Wilson', email: 'emma@example.com', role: 'Patient', date: '2024-03-22', avatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=dc2626&color=fff' },
    { id: 5, name: 'Dr. Lisa Anderson', email: 'dr.lisa@clinic.com', role: 'Doctor', date: '2024-03-21', avatar: 'https://ui-avatars.com/api/?name=Dr.+Lisa&background=0891b2&color=fff' }
  ];

  // ==================== بيانات المواعيد القادمة ====================
  const upcomingAppointments = [
    { id: 1, patient: 'John Doe', doctor: 'Dr. Sinan', time: '09:00 AM', service: 'Teeth Cleaning', status: 'confirmed' },
    { id: 2, patient: 'Sarah Smith', doctor: 'Dr. Sarah', time: '10:30 AM', service: 'Root Canal', status: 'pending' },
    { id: 3, patient: 'Mike Johnson', doctor: 'Dr. Mahmoud', time: '02:00 PM', service: 'Dental Implant', status: 'confirmed' },
    { id: 4, patient: 'Emma Wilson', doctor: 'Dr. Layla', time: '03:30 PM', service: 'Teeth Whitening', status: 'confirmed' },
    { id: 5, patient: 'Robert Brown', doctor: 'Dr. Sinan', time: '05:00 PM', service: 'Check-up', status: 'pending' }
  ];

  // ==================== بيانات الإيرادات الشهرية ====================
  const revenueData = [
    { month: 'Jan', revenue: 28500 },
    { month: 'Feb', revenue: 31200 },
    { month: 'Mar', revenue: 36800 },
    { month: 'Apr', revenue: 35200 },
    { month: 'May', revenue: 39800 },
    { month: 'Jun', revenue: 45280 }
  ];

  // ==================== بيانات الأطباء ====================
  const topDoctors = [
    { id: 1, name: 'Dr. Rahaf Ahmed', specialty: 'Implantology', patients: 1247, rating: 4.9, revenue: '$124,500' },
    { id: 2, name: 'Dr. Sarah Khalil', specialty: 'Orthodontics', patients: 982, rating: 4.8, revenue: '$98,200' },
    { id: 3, name: 'Dr. Mahmoud Ali', specialty: 'Oral Surgery', patients: 756, rating: 4.7, revenue: '$87,300' },
    { id: 4, name: 'Dr. Layla Hassan', specialty: 'Pediatric', patients: 634, rating: 4.9, revenue: '$56,800' }
  ];

  // ==================== إحصائيات إضافية ====================
  const additionalStats = [
    {
      title: 'Appointment Completion Rate',
      value: '94%',
      icon: <FaCalendarCheck />,
      color: 'blue',
      description: 'Last 30 days'
    },
    {
      title: 'Average Waiting Time',
      value: '12 min',
      icon: <FaClock />,
      color: 'orange',
      description: 'This week'
    },
    {
      title: 'New Patients This Month',
      value: '156',
      icon: <FaUsers />,
      color: 'green',
      description: '+23% vs last month'
    },
    {
      title: 'Revenue Growth',
      value: '+15.3%',
      icon: <FaPercent />,
      color: 'purple',
      description: 'vs previous month'
    }
  ];

  // ==================== إشعارات ====================
  const notifications = [
    { id: 1, message: 'New doctor registration pending', time: '5 min ago', type: 'warning' },
    { id: 2, message: 'Monthly report ready for download', time: '1 hour ago', type: 'info' },
    { id: 3, message: 'Payment of $1,200 received', time: '3 hours ago', type: 'success' },
    { id: 4, message: 'System update scheduled', time: '5 hours ago', type: 'info' }
  ];

  // ==================== توزيع المواعيد حسب الخدمة ====================
  const serviceDistribution = [
    { service: 'Teeth Cleaning', percentage: 35, color: '#2563eb' },
    { service: 'Root Canal', percentage: 20, color: '#10b981' },
    { service: 'Dental Implant', percentage: 15, color: '#f97316' },
    { service: 'Teeth Whitening', percentage: 18, color: '#8b5cf6' },
    { service: 'Other', percentage: 12, color: '#ec4899' }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="adm-status-badge confirmed"><FaCheckCircle /> Confirmed</span>;
      case 'pending':
        return <span className="adm-status-badge pending"><FaClock /> Pending</span>;
      default:
        return null;
    }
  };

  return (
    <div className="adm-dashboard">
      {/* ===== Header ===== */}
      <div className="adm-header">
        <div className="adm-header-left">
          <h1 className="adm-title">Admin Dashboard</h1>
          <p className="adm-date">{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
        
        <div className="adm-header-right">
          <button className="adm-notification-btn">
            <FaBell />
            <span className="adm-notification-badge">4</span>
          </button>
          <img 
            src="https://ui-avatars.com/api/?name=Admin&background=2563eb&color=fff&size=40" 
            alt="Admin" 
            className="adm-avatar"
          />
        </div>
      </div>

      {/* ===== Stats Grid ===== */}
      <div className="adm-stats-grid">
        {stats.map(stat => (
          <div key={stat.id} className={`adm-stat-card ${stat.color}`}>
            <div className="adm-stat-icon">{stat.icon}</div>
            <div className="adm-stat-content">
              <span className="adm-stat-title">{stat.title}</span>
              <div className="adm-stat-value-row">
                <span className="adm-stat-value">{stat.value}</span>
                <span className={`adm-stat-change ${stat.trend}`}>
                  {stat.change}
                  {stat.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Main Grid ===== */}
      <div className="adm-main-grid">
        {/* Left Column */}
        <div className="adm-left-col">
          {/* Recent Users */}
          <div className="adm-card">
            <div className="adm-card-header">
              <h3><FaUsers /> Recent Users</h3>
              <Link to="#" className="adm-view-all">View All</Link>
            </div>
            
            <div className="adm-user-list">
              {recentUsers.map(user => (
                <div key={user.id} className="adm-user-item">
                  <img src={user.avatar} alt={user.name} className="adm-user-avatar" />
                  <div className="adm-user-info">
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                  </div>
                  <div className="adm-user-meta">
                    <span className={`adm-user-role ${user.role === 'Doctor' ? 'doctor' : 'patient'}`}>
                      {user.role}
                    </span>
                    <span className="adm-user-date">{user.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Chart + Additional Stats */}
          <div className="adm-card">
            <div className="adm-card-header">
              <h3><FaChartLine /> Revenue Overview</h3>
              <div className="adm-period-selector">
                <button 
                  className={`adm-period-btn ${selectedPeriod === 'week' ? 'active' : ''}`}
                  onClick={() => setSelectedPeriod('week')}
                >Week</button>
                <button 
                  className={`adm-period-btn ${selectedPeriod === 'month' ? 'active' : ''}`}
                  onClick={() => setSelectedPeriod('month')}
                >Month</button>
                <button 
                  className={`adm-period-btn ${selectedPeriod === 'year' ? 'active' : ''}`}
                  onClick={() => setSelectedPeriod('year')}
                >Year</button>
              </div>
            </div>
            
            <div className="adm-chart-container">
              {revenueData.map((item, index) => (
                <div key={index} className="adm-chart-bar" style={{ height: `${(item.revenue / 50000) * 200}px` }}>
                  <span className="adm-chart-value">${(item.revenue / 1000).toFixed(1)}k</span>
                  <span className="adm-chart-label">{item.month}</span>
                </div>
              ))}
            </div>

            {/* Additional Stats Grid - fills the white space */}
            <div className="adm-additional-stats">
              {additionalStats.map((stat, index) => (
                <div key={index} className={`adm-additional-stat ${stat.color}`}>
                  <div className="adm-additional-icon">{stat.icon}</div>
                  <div className="adm-additional-content">
                    <span className="adm-additional-value">{stat.value}</span>
                    <span className="adm-additional-title">{stat.title}</span>
                    <span className="adm-additional-description">{stat.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Distribution */}
          <div className="adm-card">
            <div className="adm-card-header">
              <h3><FaTooth /> Service Distribution</h3>
            </div>
            
            <div className="adm-service-distribution">
              {serviceDistribution.map((item, index) => (
                <div key={index} className="adm-service-item">
                  <div className="adm-service-info">
                    <span className="adm-service-name">{item.service}</span>
                    <span className="adm-service-percentage">{item.percentage}%</span>
                  </div>
                  <div className="adm-progress-bar">
                    <div 
                      className="adm-progress-fill" 
                      style={{ 
                        width: `${item.percentage}%`,
                        backgroundColor: item.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="adm-right-col">
          {/* Top Doctors */}
          <div className="adm-card">
            <div className="adm-card-header">
              <h3><FaUserMd /> Top Doctors</h3>
              <Link to="#" className="adm-view-all">View All</Link>
            </div>
            
            <div className="adm-doctor-list">
              {topDoctors.map(doctor => (
                <div key={doctor.id} className="adm-doctor-item">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${doctor.name.replace(' ', '+')}&background=2563eb&color=fff`} 
                    alt={doctor.name} 
                    className="adm-doctor-avatar"
                  />
                  <div className="adm-doctor-info">
                    <h4>{doctor.name}</h4>
                    <p>{doctor.specialty}</p>
                    <div className="adm-doctor-stats">
                      <span><FaUsers /> {doctor.patients}</span>
                      <span><FaStar /> {doctor.rating}</span>
                    </div>
                  </div>
                  <div className="adm-doctor-revenue">{doctor.revenue}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Appointments */}
          <div className="adm-card">
            <div className="adm-card-header">
              <h3><FaCalendarAlt /> Today's Appointments</h3>
              <Link to="#" className="adm-view-all">View All</Link>
            </div>
            
            <div className="adm-appointment-list">
              {upcomingAppointments.map(app => (
                <div key={app.id} className="adm-appointment-item">
                  <div className="adm-appointment-time">{app.time}</div>
                  <div className="adm-appointment-info">
                    <h4>{app.patient}</h4>
                    <p><FaUserMd /> {app.doctor} - {app.service}</p>
                  </div>
                  {getStatusBadge(app.status)}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="adm-card">
            <h3>Quick Actions</h3>
            <div className="adm-quick-actions">
              <Link to="#" className="adm-quick-action">
                <FaUserCog /> Add User
              </Link>
              <Link to="#" className="adm-quick-action">
                <FaUserMd /> Add Doctor
              </Link>
              <Link to="#" className="adm-quick-action">
                <FaTooth /> Add Service
              </Link>
              <Link to="#" className="adm-quick-action">
                <FaFileInvoice /> Reports
              </Link>
              <Link to="#" className="adm-quick-action">
                <FaCog /> Settings
              </Link>
              <Link to="#" className="adm-quick-action">
                <FaShieldAlt /> Backup
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Notifications Panel ===== */}
      <div className="adm-notifications-panel">
        <h3><FaBell /> Recent Notifications</h3>
        <div className="adm-notification-list">
          {notifications.map(notif => (
            <div key={notif.id} className={`adm-notification-item ${notif.type}`}>
              <div className="adm-notification-content">
                <p>{notif.message}</p>
                <span className="adm-notification-time">{notif.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;