import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaUserMd, 
  FaTooth,
  FaCheckCircle,
  FaTimesCircle,
  FaEdit,
  FaTrashAlt,
  FaArrowLeft,
  FaArrowRight,
  FaChevronDown,
  FaPlus
} from 'react-icons/fa';
import './AppointmentsPage.css';

const AppointmentsPage = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);

  // قائمة الأطباء
  const doctors = [
    { id: 1, name: 'Dr. Sinan Ahmed', specialty: 'Implantology', avatar: 'https://ui-avatars.com/api/?name=Dr.+Sinan&background=2563eb&color=fff' },
    { id: 2, name: 'Dr. Sarah Khalil', specialty: 'Orthodontics', avatar: 'https://ui-avatars.com/api/?name=Dr.+Sarah&background=3b82f6&color=fff' },
    { id: 3, name: 'Dr. Mahmoud Ali', specialty: 'Oral Surgery', avatar: 'https://ui-avatars.com/api/?name=Dr.+Mahmoud&background=1d4ed8&color=fff' },
    { id: 4, name: 'Dr. Layla Hassan', specialty: 'Pediatric Dentistry', avatar: 'https://ui-avatars.com/api/?name=Dr.+Layla&background=60a5fa&color=fff' }
  ];

  // قائمة الخدمات
  const services = [
    { id: 1, name: 'Teeth Whitening', duration: '60 min', price: '$199' },
    { id: 2, name: 'Dental Implants', duration: '90 min', price: '$999' },
    { id: 3, name: 'Root Canal', duration: '75 min', price: '$499' },
    { id: 4, name: 'Orthodontics', duration: '45 min', price: '$1499' },
    { id: 5, name: 'Teeth Cleaning', duration: '30 min', price: '$79' },
    { id: 6, name: 'Filling', duration: '45 min', price: '$150' }
  ];

  // المواعيد القادمة (بيانات تجريبية)
  const [upcomingAppointments, setUpcomingAppointments] = useState([
    {
      id: 1,
      date: '2024-03-25',
      time: '10:30 AM',
      doctor: 'Dr. Sinan Ahmed',
      doctorId: 1,
      service: 'Teeth Cleaning',
      serviceId: 5,
      status: 'confirmed',
      notes: 'First time cleaning'
    },
    {
      id: 2,
      date: '2024-04-02',
      time: '02:15 PM',
      doctor: 'Dr. Sarah Khalil',
      doctorId: 2,
      service: 'Root Canal',
      serviceId: 3,
      status: 'pending',
      notes: 'Previous filling issue'
    }
  ]);

  // تاريخ المواعيد السابقة
  const [pastAppointments, setPastAppointments] = useState([
    {
      id: 101,
      date: '2024-02-15',
      time: '11:00 AM',
      doctor: 'Dr. Sinan Ahmed',
      service: 'Check-up',
      amount: '$150',
      status: 'completed',
      feedback: 'Good experience'
    },
    {
      id: 102,
      date: '2024-01-20',
      time: '03:30 PM',
      doctor: 'Dr. Mahmoud Ali',
      service: 'Filling',
      amount: '$200',
      status: 'completed',
      feedback: 'Painless procedure'
    },
    {
      id: 103,
      date: '2023-12-05',
      time: '09:45 AM',
      doctor: 'Dr. Layla Hassan',
      service: 'Cleaning',
      amount: '$120',
      status: 'completed',
      feedback: 'Very professional'
    },
    {
      id: 104,
      date: '2023-11-18',
      time: '02:00 PM',
      doctor: 'Dr. Sinan Ahmed',
      service: 'X-Ray',
      amount: '$80',
      status: 'completed',
      feedback: 'Quick and efficient'
    }
  ]);

  // الأوقات المتاحة
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
  ];

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment);
    setSelectedDate(appointment.date);
    setSelectedTime(appointment.time);
    setSelectedDoctor(appointment.doctorId.toString());
    setSelectedService(appointment.serviceId.toString());
    setShowBookingForm(true);
    setBookingStep(3);
  };

  const handleDelete = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setUpcomingAppointments(upcomingAppointments.filter(app => app.id !== appointmentId));
    }
  };

  const handleBookNew = () => {
    setEditingAppointment(null);
    setSelectedDate('');
    setSelectedTime('');
    setSelectedDoctor('');
    setSelectedService('');
    setShowBookingForm(true);
    setBookingStep(1);
  };

  const handleCloseForm = () => {
    setShowBookingForm(false);
    setEditingAppointment(null);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    
    const doctorName = doctors.find(d => d.id === parseInt(selectedDoctor))?.name;
    const serviceName = services.find(s => s.id === parseInt(selectedService))?.name;
    
    const newAppointment = {
      id: editingAppointment ? editingAppointment.id : Date.now(),
      date: selectedDate,
      time: selectedTime,
      doctor: doctorName,
      doctorId: parseInt(selectedDoctor),
      service: serviceName,
      serviceId: parseInt(selectedService),
      status: 'pending',
      notes: ''
    };

    if (editingAppointment) {
      // تحديث موعد موجود
      setUpcomingAppointments(upcomingAppointments.map(app => 
        app.id === editingAppointment.id ? newAppointment : app
      ));
    } else {
      // إضافة موعد جديد
      setUpcomingAppointments([...upcomingAppointments, newAppointment]);
    }

    handleCloseForm();
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="apt-status-badge apt-status-confirmed"><FaCheckCircle /> Confirmed</span>;
      case 'pending':
        return <span className="apt-status-badge apt-status-pending"><FaClock /> Pending</span>;
      case 'completed':
        return <span className="apt-status-badge apt-status-completed"><FaCheckCircle /> Completed</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="apt-page">
      {/* Header */}
      <div className="apt-header">
        <div className="apt-header-content">
          <h1 className="apt-header-title">My Appointments</h1>
          <p className="apt-header-subtitle">Manage and book your dental appointments</p>
        </div>
      </div>

      <div className="apt-container">
        {/* Stats Cards */}
        <div className="apt-stats-grid">
          <div className="apt-stat-card">
            <div className="apt-stat-icon blue">
              <FaCalendarAlt />
            </div>
            <div className="apt-stat-info">
              <span className="apt-stat-value">{upcomingAppointments.length}</span>
              <span className="apt-stat-label">Upcoming</span>
            </div>
          </div>
          
          <div className="apt-stat-card">
            <div className="apt-stat-icon green">
              <FaCheckCircle />
            </div>
            <div className="apt-stat-info">
              <span className="apt-stat-value">{pastAppointments.length}</span>
              <span className="apt-stat-label">Completed</span>
            </div>
          </div>
          
          <div className="apt-stat-card">
            <div className="apt-stat-icon purple">
              <FaUserMd />
            </div>
            <div className="apt-stat-info">
              <span className="apt-stat-value">{doctors.length}</span>
              <span className="apt-stat-label">Doctors</span>
            </div>
          </div>
          
          <div className="apt-stat-card">
            <div className="apt-stat-icon orange">
              <FaClock />
            </div>
            <div className="apt-stat-info">
              <span className="apt-stat-value">24/7</span>
              <span className="apt-stat-label">Service</span>
            </div>
          </div>
        </div>

        {/* Book New Appointment Button */}
        <div className="apt-book-section">
          <button onClick={handleBookNew} className="apt-book-btn">
            <FaPlus /> Book New Appointment
          </button>
        </div>

        {/* Booking Form Modal */}
        {showBookingForm && (
          <div className="apt-modal-overlay">
            <div className="apt-modal">
              <div className="apt-modal-header">
                <h2>{editingAppointment ? 'Edit Appointment' : 'Book New Appointment'}</h2>
                <button onClick={handleCloseForm} className="apt-modal-close">&times;</button>
              </div>

              {/* Progress Steps */}
              <div className="apt-progress-steps">
                <div className={`apt-step ${bookingStep >= 1 ? 'active' : ''} ${bookingStep > 1 ? 'completed' : ''}`}>
                  <span className="apt-step-number">1</span>
                  <span className="apt-step-label">Doctor</span>
                </div>
                <div className={`apt-step ${bookingStep >= 2 ? 'active' : ''} ${bookingStep > 2 ? 'completed' : ''}`}>
                  <span className="apt-step-number">2</span>
                  <span className="apt-step-label">Service</span>
                </div>
                <div className={`apt-step ${bookingStep >= 3 ? 'active' : ''}`}>
                  <span className="apt-step-number">3</span>
                  <span className="apt-step-label">Date & Time</span>
                </div>
              </div>

              <form onSubmit={handleSubmitBooking} className="apt-booking-form">
                {bookingStep === 1 && (
                  <div className="apt-form-step">
                    <h3>Select Doctor</h3>
                    <div className="apt-doctors-grid">
                      {doctors.map(doctor => (
                        <div 
                          key={doctor.id}
                          className={`apt-doctor-card ${selectedDoctor === doctor.id.toString() ? 'selected' : ''}`}
                          onClick={() => setSelectedDoctor(doctor.id.toString())}
                        >
                          <img src={doctor.avatar} alt={doctor.name} className="apt-doctor-avatar" />
                          <h4>{doctor.name}</h4>
                          <p>{doctor.specialty}</p>
                        </div>
                      ))}
                    </div>
                    <div className="apt-form-actions">
                      <button type="button" onClick={() => setBookingStep(2)} className="apt-next-btn" disabled={!selectedDoctor}>
                        Next <FaArrowRight />
                      </button>
                    </div>
                  </div>
                )}

                {bookingStep === 2 && (
                  <div className="apt-form-step">
                    <h3>Select Service</h3>
                    <div className="apt-services-grid">
                      {services.map(service => (
                        <div 
                          key={service.id}
                          className={`apt-service-card ${selectedService === service.id.toString() ? 'selected' : ''}`}
                          onClick={() => setSelectedService(service.id.toString())}
                        >
                          <FaTooth className="apt-service-icon" />
                          <div className="apt-service-info">
                            <h4>{service.name}</h4>
                            <div className="apt-service-meta">
                              <span><FaClock /> {service.duration}</span>
                              <span className="apt-service-price">{service.price}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="apt-form-actions">
                      <button type="button" onClick={() => setBookingStep(1)} className="apt-prev-btn">
                        <FaArrowLeft /> Back
                      </button>
                      <button type="button" onClick={() => setBookingStep(3)} className="apt-next-btn" disabled={!selectedService}>
                        Next <FaArrowRight />
                      </button>
                    </div>
                  </div>
                )}

                {bookingStep === 3 && (
                  <div className="apt-form-step">
                    <h3>Select Date & Time</h3>
                    
                    <div className="apt-form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="apt-date-input"
                      />
                    </div>

                    <div className="apt-form-group">
                      <label>Time</label>
                      <div className="apt-time-slots">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            type="button"
                            className={`apt-time-slot ${selectedTime === time ? 'selected' : ''}`}
                            onClick={() => setSelectedTime(time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="apt-form-actions">
                      <button type="button" onClick={() => setBookingStep(2)} className="apt-prev-btn">
                        <FaArrowLeft /> Back
                      </button>
                      <button type="submit" className="apt-submit-btn">
                        {editingAppointment ? 'Update Appointment' : 'Book Appointment'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Upcoming Appointments */}
        <div className="apt-section">
          <h2 className="apt-section-title">Upcoming Appointments</h2>
          
          {upcomingAppointments.length > 0 ? (
            <div className="apt-upcoming-grid">
              {upcomingAppointments.map(app => (
                <div key={app.id} className="apt-upcoming-card">
                  <div className="apt-card-header">
                    <div className="apt-card-date">
                      <span className="apt-card-day">{new Date(app.date).getDate()}</span>
                      <span className="apt-card-month">
                        {new Date(app.date).toLocaleString('en-US', { month: 'short' })}
                      </span>
                    </div>
                    <div className="apt-card-status">
                      {getStatusBadge(app.status)}
                    </div>
                  </div>
                  
                  <div className="apt-card-body">
                    <h3 className="apt-card-service">{app.service}</h3>
                    <p className="apt-card-doctor">
                      <FaUserMd className="apt-card-icon" /> {app.doctor}
                    </p>
                    <p className="apt-card-time">
                      <FaClock className="apt-card-icon" /> {app.time}
                    </p>
                  </div>
                  
                  <div className="apt-card-actions">
                    <button onClick={() => handleEdit(app)} className="apt-action-btn edit">
                      <FaEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(app.id)} className="apt-action-btn delete">
                      <FaTrashAlt /> Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="apt-empty-state">
              <p>No upcoming appointments</p>
              <button onClick={handleBookNew} className="apt-empty-book-btn">
                Book your first appointment
              </button>
            </div>
          )}
        </div>

        {/* Past Appointments */}
        <div className="apt-section">
          <h2 className="apt-section-title">Appointment History</h2>
          
          <div className="apt-history-list">
            {pastAppointments.map(app => (
              <div key={app.id} className="apt-history-item">
                <div className="apt-history-date">
                  <span className="apt-history-day">{new Date(app.date).getDate()}</span>
                  <span className="apt-history-month">
                    {new Date(app.date).toLocaleString('en-US', { month: 'short' })}
                  </span>
                  <span className="apt-history-year">
                    {new Date(app.date).getFullYear()}
                  </span>
                </div>
                
                <div className="apt-history-details">
                  <div className="apt-history-header">
                    <h3>{app.service}</h3>
                    {getStatusBadge(app.status)}
                  </div>
                  
                  <div className="apt-history-info">
                    <p><FaUserMd /> {app.doctor}</p>
                    <p><FaClock /> {app.time}</p>
                    <p className="apt-history-amount">{app.amount}</p>
                  </div>
                  
                  {app.feedback && (
                    <div className="apt-history-feedback">
                      <span>Feedback: </span> "{app.feedback}"
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="apt-quick-actions">
          <h3>Need Assistance?</h3>
          <div className="apt-quick-grid">
            <Link to="#" className="apt-quick-link">
              Contact Support
            </Link>
            <Link to="#" className="apt-quick-link">
              View Services
            </Link>
            <Link to="#" className="apt-quick-link">
              Meet Our Doctors
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;