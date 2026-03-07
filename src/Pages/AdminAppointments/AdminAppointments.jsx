import { useState } from 'react';
import { FaCalendarAlt,  FaClock, FaUserMd, FaTooth, FaCheckCircle,
  FaTimesCircle, FaSearch, FaFilter,  FaEnvelope, FaPhoneAlt,
  FaChevronLeft, FaChevronRight, FaDownload, FaPrint, FaSyncAlt, FaStar} from 'react-icons/fa';
import './AdminAppointments.css';

const AdminAppointments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedService, setSelectedService] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // ==================== قائمة الأطباء ====================
  const doctors = [
    { id: 1, name: 'Dr. Sinan Ahmed', specialty: 'Implantology', avatar: 'https://ui-avatars.com/api/?name=Dr.+Sinan&background=2563eb&color=fff' },
    { id: 2, name: 'Dr. Sarah Khalil', specialty: 'Orthodontics', avatar: 'https://ui-avatars.com/api/?name=Dr.+Sarah&background=3b82f6&color=fff' },
    { id: 3, name: 'Dr. Mahmoud Ali', specialty: 'Oral Surgery', avatar: 'https://ui-avatars.com/api/?name=Dr.+Mahmoud&background=1d4ed8&color=fff' },
    { id: 4, name: 'Dr. Layla Hassan', specialty: 'Pediatric Dentistry', avatar: 'https://ui-avatars.com/api/?name=Dr.+Layla&background=60a5fa&color=fff' },
    { id: 5, name: 'Dr. Omar Farouk', specialty: 'Endodontics', avatar: 'https://ui-avatars.com/api/?name=Dr.+Omar&background=2563eb&color=fff' },
    { id: 6, name: 'Dr. Nadia Suleiman', specialty: 'Periodontics', avatar: 'https://ui-avatars.com/api/?name=Dr.+Nadia&background=3b82f6&color=fff' }
  ];

  // ==================== قائمة الخدمات ====================
  const services = [
    'Teeth Cleaning',
    'Root Canal',
    'Dental Implant',
    'Teeth Whitening',
    'Orthodontics',
    'Filling',
    'Check-up',
    'X-Ray'
  ];

  // ==================== بيانات المواعيد ====================
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: 'John Doe',
      patientId: 101,
      patientAvatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff',
      patientEmail: 'john@example.com',
      patientPhone: '+963 111 222 333',
      patientAge: 34,
      patientGender: 'Male',
      date: '2024-03-25',
      time: '09:00 AM',
      service: 'Teeth Cleaning',
      doctorId: 1,
      doctorName: 'Dr. Sinan Ahmed',
      status: 'confirmed',
      notes: 'First time patient',
      insurance: 'HealthCare Plus',
      amount: '$79',
      createdAt: '2024-03-20'
    },
    {
      id: 2,
      patientName: 'Sarah Smith',
      patientId: 102,
      patientAvatar: 'https://ui-avatars.com/api/?name=Sarah+Smith&background=9333ea&color=fff',
      patientEmail: 'sarah@example.com',
      patientPhone: '+963 222 333 444',
      patientAge: 28,
      patientGender: 'Female',
      date: '2024-03-25',
      time: '10:30 AM',
      service: 'Root Canal',
      doctorId: 2,
      doctorName: 'Dr. Sarah Khalil',
      status: 'confirmed',
      notes: 'Previous filling issue',
      insurance: 'MediCare',
      amount: '$499',
      createdAt: '2024-03-19'
    },
    {
      id: 3,
      patientName: 'Mike Johnson',
      patientId: 103,
      patientAvatar: 'https://ui-avatars.com/api/?name=Mike+Johnson&background=16a34a&color=fff',
      patientEmail: 'mike@example.com',
      patientPhone: '+963 333 444 555',
      patientAge: 45,
      patientGender: 'Male',
      date: '2024-03-25',
      time: '02:00 PM',
      service: 'Dental Implant',
      doctorId: 3,
      doctorName: 'Dr. Mahmoud Ali',
      status: 'pending',
      notes: 'Consultation for implant',
      insurance: 'DentalCare',
      amount: '$999',
      createdAt: '2024-03-18'
    },
    {
      id: 4,
      patientName: 'Emma Wilson',
      patientId: 104,
      patientAvatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=dc2626&color=fff',
      patientEmail: 'emma@example.com',
      patientPhone: '+963 444 555 666',
      patientAge: 31,
      patientGender: 'Female',
      date: '2024-03-26',
      time: '11:00 AM',
      service: 'Teeth Whitening',
      doctorId: 4,
      doctorName: 'Dr. Layla Hassan',
      status: 'confirmed',
      notes: 'Before wedding',
      insurance: 'HealthCare Plus',
      amount: '$199',
      createdAt: '2024-03-17'
    },
    {
      id: 5,
      patientName: 'Robert Brown',
      patientId: 105,
      patientAvatar: 'https://ui-avatars.com/api/?name=Robert+Brown&background=f97316&color=fff',
      patientEmail: 'robert@example.com',
      patientPhone: '+963 555 666 777',
      patientAge: 52,
      patientGender: 'Male',
      date: '2024-03-26',
      time: '03:30 PM',
      service: 'Check-up',
      doctorId: 1,
      doctorName: 'Dr. Sinan Ahmed',
      status: 'cancelled',
      notes: 'Regular check-up',
      insurance: 'MediCare',
      amount: '$80',
      createdAt: '2024-03-16'
    },
    {
      id: 6,
      patientName: 'Lisa Anderson',
      patientId: 106,
      patientAvatar: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=0891b2&color=fff',
      patientEmail: 'lisa@example.com',
      patientPhone: '+963 666 777 888',
      patientAge: 29,
      patientGender: 'Female',
      date: '2024-03-27',
      time: '09:30 AM',
      service: 'Filling',
      doctorId: 2,
      doctorName: 'Dr. Sarah Khalil',
      status: 'confirmed',
      notes: 'Cavity in molar',
      insurance: 'DentalCare',
      amount: '$150',
      createdAt: '2024-03-15'
    },
    {
      id: 7,
      patientName: 'David Miller',
      patientId: 107,
      patientAvatar: 'https://ui-avatars.com/api/?name=David+Miller&background=8b5cf6&color=fff',
      patientEmail: 'david@example.com',
      patientPhone: '+963 777 888 999',
      patientAge: 41,
      patientGender: 'Male',
      date: '2024-03-27',
      time: '02:30 PM',
      service: 'Root Canal',
      doctorId: 3,
      doctorName: 'Dr. Mahmoud Ali',
      status: 'pending',
      notes: 'Severe pain',
      insurance: 'HealthCare Plus',
      amount: '$499',
      createdAt: '2024-03-14'
    },
    {
      id: 8,
      patientName: 'Jennifer Lee',
      patientId: 108,
      patientAvatar: 'https://ui-avatars.com/api/?name=Jennifer+Lee&background=ec4899&color=fff',
      patientEmail: 'jennifer@example.com',
      patientPhone: '+963 888 999 000',
      patientAge: 36,
      patientGender: 'Female',
      date: '2024-03-28',
      time: '10:00 AM',
      service: 'Teeth Cleaning',
      doctorId: 4,
      doctorName: 'Dr. Layla Hassan',
      status: 'confirmed',
      notes: 'Regular cleaning',
      insurance: 'MediCare',
      amount: '$79',
      createdAt: '2024-03-13'
    },
    {
      id: 9,
      patientName: 'Thomas Wright',
      patientId: 109,
      patientAvatar: 'https://ui-avatars.com/api/?name=Thomas+Wright&background=f59e0b&color=fff',
      patientEmail: 'thomas@example.com',
      patientPhone: '+963 999 000 111',
      patientAge: 38,
      patientGender: 'Male',
      date: '2024-03-28',
      time: '03:00 PM',
      service: 'Dental Implant',
      doctorId: 1,
      doctorName: 'Dr. Sinan Ahmed',
      status: 'confirmed',
      notes: 'Implant consultation',
      insurance: 'DentalCare',
      amount: '$999',
      createdAt: '2024-03-12'
    },
    {
      id: 10,
      patientName: 'Patricia Taylor',
      patientId: 110,
      patientAvatar: 'https://ui-avatars.com/api/?name=Patricia+Taylor&background=10b981&color=fff',
      patientEmail: 'patricia@example.com',
      patientPhone: '+963 000 111 222',
      patientAge: 47,
      patientGender: 'Female',
      date: '2024-03-29',
      time: '11:30 AM',
      service: 'Orthodontics',
      doctorId: 2,
      doctorName: 'Dr. Sarah Khalil',
      status: 'pending',
      notes: 'Braces consultation',
      insurance: 'HealthCare Plus',
      amount: '$1499',
      createdAt: '2024-03-11'
    }
  ]);

  // ==================== إحصائيات سريعة ====================
  const stats = [
    {
      title: 'Total Appointments',
      value: appointments.length,
      icon: <FaCalendarAlt />,
      color: 'blue'
    },
    {
      title: 'Confirmed',
      value: appointments.filter(a => a.status === 'confirmed').length,
      icon: <FaCheckCircle />,
      color: 'green'
    },
    {
      title: 'Pending',
      value: appointments.filter(a => a.status === 'pending').length,
      icon: <FaClock />,
      color: 'orange'
    },
    {
      title: 'Cancelled',
      value: appointments.filter(a => a.status === 'cancelled').length,
      icon: <FaTimesCircle />,
      color: 'red'
    },
    {
      title: 'Total Doctors',
      value: doctors.length,
      icon: <FaUserMd />,
      color: 'purple'
    },
    {
      title: 'Total Revenue',
      value: `$${appointments.reduce((sum, a) => {
        const amount = parseInt(a.amount.replace('$', ''));
        return sum + (a.status !== 'cancelled' ? amount : 0);
      }, 0).toLocaleString()}`,
      icon: <FaStar />,
      color: 'yellow'
    }
  ];

  // ==================== دوال المساعدة ====================
  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="adma-status-badge confirmed"><FaCheckCircle /> Confirmed</span>;
      case 'pending':
        return <span className="adma-status-badge pending"><FaClock /> Pending</span>;
      case 'cancelled':
        return <span className="adma-status-badge cancelled"><FaTimesCircle /> Cancelled</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getDoctorById = (id) => {
    return doctors.find(d => d.id === id) || { name: 'Unknown', avatar: '' };
  };

  // فلترة المواعيد
  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.patientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.patientPhone.includes(searchTerm) ||
        app.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = selectedDate ? app.date === selectedDate : true;
    const matchesDoctor = selectedDoctor === 'all' ? true : app.doctorId === parseInt(selectedDoctor);
    const matchesStatus = selectedStatus === 'all' ? true : app.status === selectedStatus;
    const matchesService = selectedService === 'all' ? true : app.service === selectedService;
    return matchesSearch && matchesDate && matchesDoctor && matchesStatus && matchesService;
  });

  // Pagination
  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAppointments = filteredAppointments.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="adma-page">
      {/* ===== Header ===== */}
      <div className="adma-header">
        <div>
          <h1 className="adma-title">Appointments Management</h1>
          <p className="adma-subtitle">View and manage all clinic appointments</p>
        </div>
        
        <div className="adma-header-actions">
          <button className="adma-export-btn">
            <FaDownload /> Export
          </button>
          <button className="adma-print-btn">
            <FaPrint /> Print
          </button>
        </div>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="adma-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`adma-stat-card ${stat.color}`}>
            <div className="adma-stat-icon">{stat.icon}</div>
            <div className="adma-stat-content">
              <span className="adma-stat-value">{stat.value}</span>
              <span className="adma-stat-label">{stat.title}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Filters ===== */}
      <div className="adma-filters">
        <div className="adma-search-box">
          <FaSearch className="adma-search-icon" />
          <input 
            type="text"
            placeholder="Search by patient, doctor, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="adma-search-input"
          />
        </div>

        <div className="adma-filter-group">
          <div className="adma-filter">
            <FaCalendarAlt className="adma-filter-icon" />
            <input 
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="adma-date-input"
              placeholder="Filter by date"
            />
          </div>

          <div className="adma-filter">
            <FaUserMd className="adma-filter-icon" />
            <select 
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="adma-select"
            >
              <option value="all">All Doctors</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
              ))}
            </select>
          </div>

          <div className="adma-filter">
            <FaFilter className="adma-filter-icon" />
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="adma-select"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="adma-filter">
            <FaTooth className="adma-filter-icon" />
            <select 
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="adma-select"
            >
              <option value="all">All Services</option>
              {services.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>

          <button 
            className="adma-reset-btn"
            onClick={() => {
              setSearchTerm('');
              setSelectedDate('');
              setSelectedDoctor('all');
              setSelectedStatus('all');
              setSelectedService('all');
              setCurrentPage(1);
            }}
          >
            <FaSyncAlt /> Reset
          </button>
        </div>
      </div>

      {/* ===== Appointments Table ===== */}
      <div className="adma-table-container">
        <table className="adma-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date & Time</th>
              <th>Service</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAppointments.map(app => (
              <tr key={app.id}>
                <td>
                  <div className="adma-patient-cell">
                    <img src={app.patientAvatar} alt={app.patientName} className="adma-patient-avatar" />
                    <div className="adma-patient-info">
                      <div className="adma-patient-name">{app.patientName}</div>
                      <div className="adma-patient-details">
                        <span><FaEnvelope /> {app.patientEmail}</span>
                        <span><FaPhoneAlt /> {app.patientPhone}</span>
                      </div>
                    </div>
                  </div>
                </td>
                
                <td>
                  <div className="adma-doctor-cell">
                    <img 
                      src={getDoctorById(app.doctorId).avatar} 
                      alt={app.doctorName} 
                      className="adma-doctor-avatar" 
                    />
                    <div>
                      <div className="adma-doctor-name">{app.doctorName}</div>
                    </div>
                  </div>
                </td>
                
                <td>
                  <div className="adma-datetime">
                    <div className="adma-date">{formatDate(app.date)}</div>
                    <div className="adma-time"><FaClock /> {app.time}</div>
                  </div>
                </td>
                
                <td>
                  <div className="adma-service">
                    <FaTooth className="adma-service-icon" />
                    {app.service}
                  </div>
                </td>
                
                <td>
                  <span className="adma-amount">{app.amount}</span>
                </td>
                
                <td>
                  {getStatusBadge(app.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredAppointments.length === 0 && (
          <div className="adma-empty">
            <FaCalendarAlt className="adma-empty-icon" />
            <h3>No appointments found</h3>
            <p>Try adjusting your search filters</p>
          </div>
        )}
      </div>

      {/* ===== Pagination ===== */}
      {totalPages > 1 && (
        <div className="adma-pagination">
          <button 
            className="adma-pagination-btn"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <FaChevronLeft />
          </button>
          
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`adma-pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          
          <button 
            className="adma-pagination-btn"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      {/* ===== Table Footer ===== */}
      <div className="adma-table-footer">
        <div className="adma-showing">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredAppointments.length)} of {filteredAppointments.length} appointments
        </div>
      </div>
    </div>
  );
};

export default AdminAppointments;