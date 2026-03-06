import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCalendarAlt, FaClock, FaUserMd, FaTooth, FaCheckCircle, FaTimesCircle, 
  FaBell, FaEdit, FaSearch, FaFilter, FaCheck, FaBan, FaEnvelope, 
  FaPhoneAlt, FaEye, FaTrashAlt, FaPlus, FaDownload, FaPrint,
  FaSyncAlt, FaExclamationCircle, FaNotesMedical, FaSave, FaTimes
} from 'react-icons/fa';
import './DoctorAppointments.css';

const DoctorAppointments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showNewModal, setShowNewModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [reminderMessage, setReminderMessage] = useState('');
  const [editForm, setEditForm] = useState({
    patientName: '',
    service: '',
    date: '',
    time: '',
    duration: '',
    notes: ''
  });

  // ==================== بيانات المواعيد ====================
  const [appointments, setAppointments] = useState([
    { 
      id: 1, 
      patientName: 'John Doe', 
      patientId: 101,
      patientAvatar: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff',
      date: '2024-03-25', 
      time: '09:00 AM', 
      service: 'Teeth Cleaning',
      status: 'pending',
      phone: '+963 111 222 333',
      email: 'john@example.com',
      notes: 'First time patient, nervous about procedure',
      duration: '30 min',
      insurance: 'HealthCare Plus'
    },
    { 
      id: 2, 
      patientName: 'Sarah Smith', 
      patientId: 102,
      patientAvatar: 'https://ui-avatars.com/api/?name=Sarah+Smith&background=9333ea&color=fff',
      date: '2024-03-25', 
      time: '10:30 AM', 
      service: 'Root Canal',
      status: 'confirmed',
      phone: '+963 222 333 444',
      email: 'sarah@example.com',
      notes: 'Previous filling issue',
      duration: '60 min',
      insurance: 'MediCare'
    },
    { 
      id: 3, 
      patientName: 'Mike Johnson', 
      patientId: 103,
      patientAvatar: 'https://ui-avatars.com/api/?name=Mike+Johnson&background=16a34a&color=fff',
      date: '2024-03-25', 
      time: '02:00 PM', 
      service: 'Dental Implant',
      status: 'confirmed',
      phone: '+963 333 444 555',
      email: 'mike@example.com',
      notes: 'Consultation for implant',
      duration: '90 min',
      insurance: 'DentalCare'
    },
    { 
      id: 4, 
      patientName: 'Emma Wilson', 
      patientId: 104,
      patientAvatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=dc2626&color=fff',
      date: '2024-03-26', 
      time: '11:00 AM', 
      service: 'Teeth Whitening',
      status: 'pending',
      phone: '+963 444 555 666',
      email: 'emma@example.com',
      notes: 'Wants whitening before wedding',
      duration: '45 min',
      insurance: 'HealthCare Plus'
    },
    { 
      id: 5, 
      patientName: 'Robert Brown', 
      patientId: 105,
      patientAvatar: 'https://ui-avatars.com/api/?name=Robert+Brown&background=f97316&color=fff',
      date: '2024-03-26', 
      time: '03:30 PM', 
      service: 'Check-up',
      status: 'cancelled',
      phone: '+963 555 666 777',
      email: 'robert@example.com',
      notes: 'Regular check-up',
      duration: '30 min',
      insurance: 'MediCare'
    },
    { 
      id: 6, 
      patientName: 'Lisa Anderson', 
      patientId: 106,
      patientAvatar: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=0891b2&color=fff',
      date: '2024-03-27', 
      time: '09:30 AM', 
      service: 'Filling',
      status: 'confirmed',
      phone: '+963 666 777 888',
      email: 'lisa@example.com',
      notes: 'Cavity in lower molar',
      duration: '45 min',
      insurance: 'DentalCare'
    }
  ]);

  // ==================== دوال المساعدة ====================
  const handleAccept = (id) => {
    setAppointments(appointments.map(app => 
      app.id === id ? { ...app, status: 'confirmed' } : app
    ));
  };

  const handleCancel = (id) => {
    setAppointments(appointments.map(app => 
      app.id === id ? { ...app, status: 'cancelled' } : app
    ));
    setShowCancelModal(false);
    setSelectedAppointment(null);
  };

  const handleReminder = (appointment) => {
    setSelectedAppointment(appointment);
    setShowReminderModal(true);
  };

  const handleEdit = (appointment) => {
    setSelectedAppointment(appointment);
    setEditForm({
      patientName: appointment.patientName,
      service: appointment.service,
      date: appointment.date,
      time: appointment.time,
      duration: appointment.duration,
      notes: appointment.notes
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    setAppointments(appointments.map(app => 
      app.id === selectedAppointment.id ? 
      { ...app, ...editForm } : app
    ));
    setShowEditModal(false);
    setSelectedAppointment(null);
  };

  const handleNewAppointment = () => {
    setEditForm({
      patientName: '',
      service: '',
      date: '',
      time: '',
      duration: '30 min',
      notes: ''
    });
    setShowNewModal(true);
  };

  const handleSaveNew = () => {
    const newId = Math.max(...appointments.map(a => a.id)) + 1;
    const newAppointment = {
      id: newId,
      patientName: editForm.patientName,
      patientId: 100 + newId,
      patientAvatar: `https://ui-avatars.com/api/?name=${editForm.patientName.replace(' ', '+')}&background=3b82f6&color=fff`,
      date: editForm.date,
      time: editForm.time,
      service: editForm.service,
      status: 'pending',
      phone: '+963 000 000 000',
      email: 'new@example.com',
      notes: editForm.notes,
      duration: editForm.duration,
      insurance: 'Not specified'
    };
    setAppointments([...appointments, newAppointment]);
    setShowNewModal(false);
  };

  const sendReminder = () => {
    console.log('Reminder sent to:', selectedAppointment.patientName, 'Message:', reminderMessage);
    setShowReminderModal(false);
    setReminderMessage('');
    setSelectedAppointment(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      setAppointments(appointments.filter(app => app.id !== id));
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed':
        return <span className="dra-status-badge confirmed"><FaCheckCircle /> Confirmed</span>;
      case 'pending':
        return <span className="dra-status-badge pending"><FaClock /> Pending</span>;
      case 'cancelled':
        return <span className="dra-status-badge cancelled"><FaTimesCircle /> Cancelled</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // إحصائيات سريعة
  const stats = [
    { 
      label: 'Total', 
      value: appointments.length, 
      color: 'blue',
      icon: <FaCalendarAlt />
    },
    { 
      label: 'Confirmed', 
      value: appointments.filter(a => a.status === 'confirmed').length, 
      color: 'green',
      icon: <FaCheckCircle />
    },
    { 
      label: 'Pending', 
      value: appointments.filter(a => a.status === 'pending').length, 
      color: 'orange',
      icon: <FaClock />
    },
    { 
      label: 'Cancelled', 
      value: appointments.filter(a => a.status === 'cancelled').length, 
      color: 'red',
      icon: <FaTimesCircle />
    }
  ];

  // فلترة المواعيد
  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.phone.includes(searchTerm);
    const matchesDate = selectedDate ? app.date === selectedDate : true;
    const matchesStatus = selectedStatus === 'all' ? true : app.status === selectedStatus;
    return matchesSearch && matchesDate && matchesStatus;
  });

  return (
    <div className="dra-page">
      {/* ===== Header ===== */}
      <div className="dra-header">
        <div>
          <h1 className="dra-title">Appointments Management</h1>
          <p className="dra-subtitle">Manage and track all patient appointments</p>
        </div>
        
        <button onClick={handleNewAppointment} className="dra-new-btn">
          <FaPlus /> New Appointment
        </button>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="dra-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`dra-stat-card ${stat.color}`}>
            <div className="dra-stat-icon">{stat.icon}</div>
            <div>
              <span className="dra-stat-value">{stat.value}</span>
              <span className="dra-stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Filters ===== */}
      <div className="dra-filters">
        <div className="dra-search-box">
          <FaSearch className="dra-search-icon" />
          <input 
            type="text" 
            placeholder="Search by patient, service or phone..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="dra-search-input"
          />
        </div>
        
        <div className="dra-filter-group">
          <div className="dra-filter-item">
            <FaCalendarAlt className="dra-filter-icon" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="dra-date-input"
            />
          </div>
          
          <div className="dra-filter-item">
            <FaFilter className="dra-filter-icon" />
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="dra-select-input"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <button className="dra-filter-btn">
            <FaSyncAlt /> Reset
          </button>
        </div>
      </div>

      {/* ===== Appointments Table ===== */}
      <div className="dra-table-container">
        <table className="dra-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date & Time</th>
              <th>Service</th>
              <th>Duration</th>
              <th>Contact</th>
              <th>Insurance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map(app => (
              <tr key={app.id}>
                <td>
                  <div className="dra-patient-cell">
                    <img src={app.patientAvatar} alt={app.patientName} className="dra-patient-avatar" />
                    <div>
                      <div className="dra-patient-name">{app.patientName}</div>
                      <div className="dra-patient-id">ID: {app.patientId}</div>
                    </div>
                  </div>
                </td>
                
                <td>
                  <div className="dra-datetime">
                    <div className="dra-date">{formatDate(app.date)}</div>
                    <div className="dra-time">{app.time}</div>
                  </div>
                </td>
                
                <td>
                  <div className="dra-service">
                    <FaTooth className="dra-service-icon" />
                    {app.service}
                  </div>
                </td>
                
                <td>
                  <span className="dra-duration">{app.duration}</span>
                </td>
                
                <td>
                  <div className="dra-contact">
                    <div className="dra-contact-item">
                      <FaPhoneAlt className="dra-contact-icon" />
                      {app.phone}
                    </div>
                    <div className="dra-contact-item">
                      <FaEnvelope className="dra-contact-icon" />
                      {app.email}
                    </div>
                  </div>
                </td>
                
                <td>
                  <span className="dra-insurance">{app.insurance}</span>
                </td>
                
                <td>
                  {getStatusBadge(app.status)}
                </td>
                
                <td>
                  <div className="dra-actions">
                    {app.status === 'pending' && (
                      <>
                        <button 
                          className="dra-action-btn accept"
                          onClick={() => handleAccept(app.id)}
                          title="Accept"
                        >
                          <FaCheck />
                        </button>
                        <button 
                          className="dra-action-btn decline"
                          onClick={() => {
                            setSelectedAppointment(app);
                            setShowCancelModal(true);
                          }}
                          title="Decline"
                        >
                          <FaBan />
                        </button>
                      </>
                    )}
                    
                    {app.status === 'confirmed' && (
                      <>
                        <button 
                          className="dra-action-btn reminder"
                          onClick={() => handleReminder(app)}
                          title="Send Reminder"
                        >
                          <FaBell />
                        </button>
                        <button 
                          className="dra-action-btn edit"
                          onClick={() => handleEdit(app)}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                      </>
                    )}
                    
                    {app.status === 'cancelled' && (
                      <span className="dra-cancelled-label">Cancelled</span>
                    )}
                    
                    <button 
                      className="dra-action-btn delete"
                      onClick={() => handleDelete(app.id)}
                      title="Delete"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredAppointments.length === 0 && (
          <div className="dra-empty">
            <FaCalendarAlt className="dra-empty-icon" />
            <h3>No appointments found</h3>
            <p>Try adjusting your search filters</p>
          </div>
        )}
      </div>

      {/* ===== Table Footer ===== */}
      <div className="dra-table-footer">
        <div className="dra-showing">
          Showing {filteredAppointments.length} of {appointments.length} appointments
        </div>
        <div className="dra-export-actions">
          <button className="dra-export-btn">
            <FaDownload /> Export
          </button>
          <button className="dra-export-btn">
            <FaPrint /> Print
          </button>
        </div>
      </div>

      {/* ===== New Appointment Modal ===== */}
      {showNewModal && (
        <div className="dra-modal-overlay">
          <div className="dra-modal">
            <div className="dra-modal-header">
              <h3>New Appointment</h3>
              <button className="dra-modal-close" onClick={() => setShowNewModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="dra-modal-body">
              <div className="dra-form-group">
                <label>Patient Name</label>
                <input 
                  type="text"
                  className="dra-input"
                  value={editForm.patientName}
                  onChange={(e) => setEditForm({...editForm, patientName: e.target.value})}
                  placeholder="Enter patient name"
                />
              </div>
              
              <div className="dra-form-group">
                <label>Service</label>
                <input 
                  type="text"
                  className="dra-input"
                  value={editForm.service}
                  onChange={(e) => setEditForm({...editForm, service: e.target.value})}
                  placeholder="Enter service"
                />
              </div>
              
              <div className="dra-form-row">
                <div className="dra-form-group">
                  <label>Date</label>
                  <input 
                    type="date"
                    className="dra-input"
                    value={editForm.date}
                    onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                  />
                </div>
                
                <div className="dra-form-group">
                  <label>Time</label>
                  <input 
                    type="time"
                    className="dra-input"
                    value={editForm.time}
                    onChange={(e) => setEditForm({...editForm, time: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="dra-form-group">
                <label>Duration</label>
                <select 
                  className="dra-select-input"
                  value={editForm.duration}
                  onChange={(e) => setEditForm({...editForm, duration: e.target.value})}
                >
                  <option value="15 min">15 min</option>
                  <option value="30 min">30 min</option>
                  <option value="45 min">45 min</option>
                  <option value="60 min">60 min</option>
                  <option value="90 min">90 min</option>
                </select>
              </div>
              
              <div className="dra-form-group">
                <label>Notes</label>
                <textarea 
                  className="dra-textarea"
                  rows="3"
                  value={editForm.notes}
                  onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                  placeholder="Add any notes..."
                />
              </div>
            </div>
            
            <div className="dra-modal-footer">
              <button className="dra-modal-cancel" onClick={() => setShowNewModal(false)}>
                Cancel
              </button>
              <button className="dra-modal-save" onClick={handleSaveNew}>
                <FaSave /> Create Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Edit Modal ===== */}
      {showEditModal && selectedAppointment && (
        <div className="dra-modal-overlay">
          <div className="dra-modal">
            <div className="dra-modal-header">
              <h3>Edit Appointment</h3>
              <button className="dra-modal-close" onClick={() => setShowEditModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="dra-modal-body">
              <div className="dra-form-group">
                <label>Patient Name</label>
                <input 
                  type="text"
                  className="dra-input"
                  value={editForm.patientName}
                  onChange={(e) => setEditForm({...editForm, patientName: e.target.value})}
                />
              </div>
              
              <div className="dra-form-group">
                <label>Service</label>
                <input 
                  type="text"
                  className="dra-input"
                  value={editForm.service}
                  onChange={(e) => setEditForm({...editForm, service: e.target.value})}
                />
              </div>
              
              <div className="dra-form-row">
                <div className="dra-form-group">
                  <label>Date</label>
                  <input 
                    type="date"
                    className="dra-input"
                    value={editForm.date}
                    onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                  />
                </div>
                
                <div className="dra-form-group">
                  <label>Time</label>
                  <input 
                    type="time"
                    className="dra-input"
                    value={editForm.time}
                    onChange={(e) => setEditForm({...editForm, time: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="dra-form-group">
                <label>Duration</label>
                <select 
                  className="dra-select-input"
                  value={editForm.duration}
                  onChange={(e) => setEditForm({...editForm, duration: e.target.value})}
                >
                  <option value="15 min">15 min</option>
                  <option value="30 min">30 min</option>
                  <option value="45 min">45 min</option>
                  <option value="60 min">60 min</option>
                  <option value="90 min">90 min</option>
                </select>
              </div>
              
              <div className="dra-form-group">
                <label>Notes</label>
                <textarea 
                  className="dra-textarea"
                  rows="3"
                  value={editForm.notes}
                  onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                />
              </div>
            </div>
            
            <div className="dra-modal-footer">
              <button className="dra-modal-cancel" onClick={() => setShowEditModal(false)}>
                Cancel
              </button>
              <button className="dra-modal-save" onClick={handleSaveEdit}>
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Reminder Modal ===== */}
      {showReminderModal && selectedAppointment && (
        <div className="dra-modal-overlay">
          <div className="dra-modal">
            <div className="dra-modal-header">
              <h3>Send Reminder</h3>
              <button className="dra-modal-close" onClick={() => setShowReminderModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="dra-modal-body">
              <div className="dra-reminder-patient">
                <img src={selectedAppointment.patientAvatar} alt={selectedAppointment.patientName} />
                <div>
                  <h4>{selectedAppointment.patientName}</h4>
                  <p>{selectedAppointment.service} - {selectedAppointment.date} at {selectedAppointment.time}</p>
                </div>
              </div>
              
              <div className="dra-form-group">
                <label>Reminder Message</label>
                <textarea 
                  className="dra-textarea"
                  rows="4"
                  value={reminderMessage}
                  onChange={(e) => setReminderMessage(e.target.value)}
                  placeholder="Type your reminder message here..."
                />
              </div>
              
              <div className="dra-reminder-options">
                <label className="dra-checkbox">
                  <input type="checkbox" /> Send via SMS
                </label>
                <label className="dra-checkbox">
                  <input type="checkbox" checked /> Send via Email
                </label>
              </div>
            </div>
            
            <div className="dra-modal-footer">
              <button className="dra-modal-cancel" onClick={() => setShowReminderModal(false)}>
                Cancel
              </button>
              <button className="dra-modal-send" onClick={sendReminder}>
                <FaBell /> Send Reminder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Cancel Modal ===== */}
      {showCancelModal && selectedAppointment && (
        <div className="dra-modal-overlay">
          <div className="dra-modal">
            <div className="dra-modal-header">
              <h3>Cancel Appointment</h3>
              <button className="dra-modal-close" onClick={() => setShowCancelModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="dra-modal-body">
              <div className="dra-cancel-warning">
                <FaExclamationCircle className="dra-warning-icon" />
                <p>Are you sure you want to cancel this appointment?</p>
              </div>
              
              <div className="dra-reminder-patient">
                <img src={selectedAppointment.patientAvatar} alt={selectedAppointment.patientName} />
                <div>
                  <h4>{selectedAppointment.patientName}</h4>
                  <p>{selectedAppointment.service} - {selectedAppointment.date} at {selectedAppointment.time}</p>
                </div>
              </div>
              
              <div className="dra-form-group">
                <label>Cancellation Reason</label>
                <select className="dra-select-input">
                  <option>Patient requested</option>
                  <option>Schedule conflict</option>
                  <option>Emergency</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div className="dra-form-group">
                <label>Additional Notes</label>
                <textarea 
                  className="dra-textarea"
                  rows="3"
                  placeholder="Add any notes about cancellation..."
                />
              </div>
            </div>
            
            <div className="dra-modal-footer">
              <button className="dra-modal-cancel" onClick={() => setShowCancelModal(false)}>
                Keep Appointment
              </button>
              <button className="dra-modal-delete" onClick={() => handleCancel(selectedAppointment.id)}>
                <FaBan /> Cancel Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;