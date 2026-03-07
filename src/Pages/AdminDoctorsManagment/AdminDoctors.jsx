import { useState } from 'react';
import {  FaUsers ,FaFilter,
  FaUserMd, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaBirthdayCake, 
  FaVenusMars, 
  FaIdCard,
  FaGraduationCap,
  FaBriefcase,
  FaStar,
  FaAward,
  FaClock,
  FaEdit,
  FaTrashAlt,
  FaPlus,
  FaSearch,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaToggleOn,
  FaToggleOff,
  FaCalendarAlt,
  FaDollarSign,
  FaStethoscope,
  FaCertificate,
  FaLanguage,
  FaSave,
  FaTimes,
  FaExclamationCircle,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import './AdminDoctors.css';

const AdminDoctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // ==================== بيانات الأطباء ====================
  const [doctors, setDoctors] = useState([
    {
      id: 1,
      firstName: 'Sinan',
      lastName: 'Ahmed',
      fullName: 'Dr. Sinan Ahmed',
      email: 'dr.sinan@clinic.com',
      phone: '+963 987 654 321',
      dateOfBirth: '1980-03-12',
      gender: 'Male',
      address: '123 Medical Street, Damascus, Syria',
      specialty: 'Implantology & Cosmetic Dentistry',
      license: 'SYD-12345',
      experience: '15 years',
      education: [
        'PhD in Dental Surgery - Damascus University (2008)',
        'Masters in Implantology - Cairo University (2012)'
      ],
      certifications: [
        'American Board of Dental Implants',
        'European Academy of Esthetic Dentistry'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)'],
      consultationFee: '$150',
      workingHours: 'Mon-Fri: 9:00 AM - 5:00 PM',
      status: 'active',
      rating: 4.9,
      totalPatients: 1247,
      totalAppointments: 3250,
      revenue: '$124,500',
      joinedDate: '2010-01-15',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Sinan&background=2563eb&color=fff&size=128'
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Khalil',
      fullName: 'Dr. Sarah Khalil',
      email: 'dr.sarah@clinic.com',
      phone: '+963 987 654 322',
      dateOfBirth: '1985-07-22',
      gender: 'Female',
      address: '456 Medical Street, Damascus, Syria',
      specialty: 'Orthodontics',
      license: 'SYD-67890',
      experience: '12 years',
      education: [
        'PhD in Orthodontics - Damascus University (2012)',
        'Masters in Orthodontics - Cairo University (2014)'
      ],
      certifications: [
        'European Orthodontic Society',
        'American Association of Orthodontists'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)', 'French (Intermediate)'],
      consultationFee: '$140',
      workingHours: 'Mon-Thu: 10:00 AM - 6:00 PM',
      status: 'active',
      rating: 4.8,
      totalPatients: 982,
      totalAppointments: 2150,
      revenue: '$98,200',
      joinedDate: '2012-03-10',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Sarah&background=9333ea&color=fff&size=128'
    },
    {
      id: 3,
      firstName: 'Mahmoud',
      lastName: 'Ali',
      fullName: 'Dr. Mahmoud Ali',
      email: 'dr.mahmoud@clinic.com',
      phone: '+963 987 654 323',
      dateOfBirth: '1978-11-05',
      gender: 'Male',
      address: '789 Medical Street, Damascus, Syria',
      specialty: 'Oral Surgery',
      license: 'SYD-54321',
      experience: '18 years',
      education: [
        'PhD in Oral Surgery - Damascus University (2005)',
        'Fellowship in Oral Surgery - London (2010)'
      ],
      certifications: [
        'International Association of Oral Surgeons',
        'European Board of Oral Surgery'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)'],
      consultationFee: '$200',
      workingHours: 'Mon-Wed: 8:00 AM - 4:00 PM',
      status: 'active',
      rating: 4.7,
      totalPatients: 756,
      totalAppointments: 1890,
      revenue: '$87,300',
      joinedDate: '2008-06-20',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Mahmoud&background=16a34a&color=fff&size=128'
    },
    {
      id: 4,
      firstName: 'Layla',
      lastName: 'Hassan',
      fullName: 'Dr. Layla Hassan',
      email: 'dr.layla@clinic.com',
      phone: '+963 987 654 324',
      dateOfBirth: '1988-09-18',
      gender: 'Female',
      address: '321 Medical Street, Damascus, Syria',
      specialty: 'Pediatric Dentistry',
      license: 'SYD-09876',
      experience: '10 years',
      education: [
        'PhD in Pediatric Dentistry - Damascus University (2014)',
        'Masters in Pediatric Dentistry - Cairo University (2016)'
      ],
      certifications: [
        'International Association of Pediatric Dentistry',
        'European Academy of Pediatric Dentistry'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)'],
      consultationFee: '$120',
      workingHours: 'Tue-Sat: 9:00 AM - 3:00 PM',
      status: 'active',
      rating: 4.9,
      totalPatients: 634,
      totalAppointments: 1420,
      revenue: '$56,800',
      joinedDate: '2015-09-05',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Layla&background=dc2626&color=fff&size=128'
    },
    {
      id: 5,
      firstName: 'Omar',
      lastName: 'Farouk',
      fullName: 'Dr. Omar Farouk',
      email: 'dr.omar@clinic.com',
      phone: '+963 987 654 325',
      dateOfBirth: '1982-04-30',
      gender: 'Male',
      address: '654 Medical Street, Damascus, Syria',
      specialty: 'Endodontics',
      license: 'SYD-13579',
      experience: '14 years',
      education: [
        'PhD in Endodontics - Damascus University (2010)',
        'Masters in Endodontics - Cairo University (2012)'
      ],
      certifications: [
        'European Society of Endodontology',
        'American Association of Endodontists'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)'],
      consultationFee: '$160',
      workingHours: 'Mon-Fri: 11:00 AM - 7:00 PM',
      status: 'inactive',
      rating: 4.6,
      totalPatients: 523,
      totalAppointments: 1150,
      revenue: '$45,200',
      joinedDate: '2018-02-12',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Omar&background=f97316&color=fff&size=128'
    },
    {
      id: 6,
      firstName: 'Nadia',
      lastName: 'Suleiman',
      fullName: 'Dr. Nadia Suleiman',
      email: 'dr.nadia@clinic.com',
      phone: '+963 987 654 326',
      dateOfBirth: '1984-12-03',
      gender: 'Female',
      address: '987 Medical Street, Damascus, Syria',
      specialty: 'Periodontics',
      license: 'SYD-24680',
      experience: '13 years',
      education: [
        'PhD in Periodontics - Damascus University (2011)',
        'Masters in Periodontics - Cairo University (2013)'
      ],
      certifications: [
        'European Federation of Periodontology',
        'American Academy of Periodontology'
      ],
      languages: ['Arabic (Native)', 'English (Fluent)', 'German (Basic)'],
      consultationFee: '$170',
      workingHours: 'Mon-Thu: 9:00 AM - 5:00 PM',
      status: 'active',
      rating: 4.8,
      totalPatients: 687,
      totalAppointments: 1630,
      revenue: '$68,700',
      joinedDate: '2016-11-08',
      avatar: 'https://ui-avatars.com/api/?name=Dr.+Nadia&background=8b5cf6&color=fff&size=128'
    }
  ]);

  // ==================== بيانات النموذج ====================
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'Male',
    address: '',
    specialty: '',
    license: '',
    experience: '',
    consultationFee: '',
    workingHours: '',
    status: 'active'
  });

  // ==================== قائمة التخصصات ====================
  const specialties = [
    'all',
    'Implantology & Cosmetic Dentistry',
    'Orthodontics',
    'Oral Surgery',
    'Pediatric Dentistry',
    'Endodontics',
    'Periodontics'
  ];

  // ==================== إحصائيات سريعة ====================
  const stats = [
    {
      title: 'Total Doctors',
      value: doctors.length,
      icon: <FaUserMd />,
      color: 'blue'
    },
    {
      title: 'Active Doctors',
      value: doctors.filter(d => d.status === 'active').length,
      icon: <FaCheckCircle />,
      color: 'green'
    },
    {
      title: 'Inactive Doctors',
      value: doctors.filter(d => d.status === 'inactive').length,
      icon: <FaTimesCircle />,
      color: 'orange'
    },
    {
      title: 'Specialties',
      value: [...new Set(doctors.map(d => d.specialty))].length,
      icon: <FaStethoscope />,
      color: 'purple'
    },
    {
      title: 'Total Patients',
      value: doctors.reduce((sum, d) => sum + d.totalPatients, 0).toLocaleString(),
      icon: <FaUsers />,
      color: 'pink'
    },
    {
      title: 'Total Revenue',
      value: `$${doctors.reduce((sum, d) => sum + parseInt(d.revenue.replace(/[$,]/g, '')), 0).toLocaleString()}`,
      icon: <FaDollarSign />,
      color: 'yellow'
    }
  ];

  // ==================== دوال المساعدة ====================
  const handleAddDoctor = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: 'Male',
      address: '',
      specialty: '',
      license: '',
      experience: '',
      consultationFee: '',
      workingHours: '',
      status: 'active'
    });
    setShowAddModal(true);
  };

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      email: doctor.email,
      phone: doctor.phone,
      dateOfBirth: doctor.dateOfBirth,
      gender: doctor.gender,
      address: doctor.address,
      specialty: doctor.specialty,
      license: doctor.license,
      experience: doctor.experience,
      consultationFee: doctor.consultationFee.replace('$', ''),
      workingHours: doctor.workingHours,
      status: doctor.status
    });
    setShowEditModal(true);
  };

  const handleViewDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowViewModal(true);
  };

  const handleDeleteDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowDeleteModal(true);
  };

  const handleSaveNew = () => {
    const newDoctor = {
      id: doctors.length + 1,
      firstName: formData.firstName,
      lastName: formData.lastName,
      fullName: `Dr. ${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      address: formData.address,
      specialty: formData.specialty,
      license: formData.license,
      experience: formData.experience,
      education: [],
      certifications: [],
      languages: ['Arabic (Native)'],
      consultationFee: `$${formData.consultationFee}`,
      workingHours: formData.workingHours,
      status: formData.status,
      rating: 0,
      totalPatients: 0,
      totalAppointments: 0,
      revenue: '$0',
      joinedDate: new Date().toISOString().split('T')[0],
      avatar: `https://ui-avatars.com/api/?name=Dr.+${formData.firstName}+${formData.lastName}&background=2563eb&color=fff&size=128`
    };

    setDoctors([...doctors, newDoctor]);
    setShowAddModal(false);
    setSuccessMessage('Doctor added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleSaveEdit = () => {
    setDoctors(doctors.map(d => 
      d.id === selectedDoctor.id ? {
        ...d,
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `Dr. ${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        address: formData.address,
        specialty: formData.specialty,
        license: formData.license,
        experience: formData.experience,
        consultationFee: `$${formData.consultationFee}`,
        workingHours: formData.workingHours,
        status: formData.status,
        avatar: `https://ui-avatars.com/api/?name=Dr.+${formData.firstName}+${formData.lastName}&background=2563eb&color=fff&size=128`
      } : d
    ));
    setShowEditModal(false);
    setSuccessMessage('Doctor updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleConfirmDelete = () => {
    setDoctors(doctors.filter(d => d.id !== selectedDoctor.id));
    setShowDeleteModal(false);
    setSuccessMessage('Doctor deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleToggleStatus = (doctor) => {
    setDoctors(doctors.map(d => 
      d.id === doctor.id ? {
        ...d,
        status: d.status === 'active' ? 'inactive' : 'active'
      } : d
    ));
    setSuccessMessage(`Doctor ${doctor.status === 'active' ? 'deactivated' : 'activated'}!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // فلترة الأطباء
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' ? true : doctor.specialty === selectedSpecialty;
    const matchesStatus = selectedStatus === 'all' ? true : doctor.status === selectedStatus;
    return matchesSearch && matchesSpecialty && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="adm-doctors-page">
      {/* Success Message */}
      {successMessage && (
        <div className="adm-doctors-success">
          <FaCheckCircle /> {successMessage}
        </div>
      )}

      {/* ===== Header ===== */}
      <div className="adm-doctors-header">
        <div>
          <h1 className="adm-doctors-title">Doctor Management</h1>
          <p className="adm-doctors-subtitle">Manage all doctors and their information</p>
        </div>
        
        <button onClick={handleAddDoctor} className="adm-doctors-add-btn">
          <FaPlus /> Add New Doctor
        </button>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="adm-doctors-stats">
        {stats.map((stat, index) => (
          <div key={index} className={`adm-doctors-stat-card ${stat.color}`}>
            <div className="adm-doctors-stat-icon">{stat.icon}</div>
            <div className="adm-doctors-stat-content">
              <span className="adm-doctors-stat-value">{stat.value}</span>
              <span className="adm-doctors-stat-label">{stat.title}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Filters ===== */}
      <div className="adm-doctors-filters">
        <div className="adm-doctors-search">
          <FaSearch className="adm-doctors-search-icon" />
          <input 
            type="text"
            placeholder="Search doctors by name, email or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="adm-doctors-search-input"
          />
        </div>

        <div className="adm-doctors-filter-group">
          <div className="adm-doctors-filter">
            <FaFilter className="adm-doctors-filter-icon" />
            <select 
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="adm-doctors-select"
            >
              {specialties.map(s => (
                <option key={s} value={s}>
                  {s === 'all' ? 'All Specialties' : s}
                </option>
              ))}
            </select>
          </div>

          <div className="adm-doctors-filter">
            <FaFilter className="adm-doctors-filter-icon" />
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="adm-doctors-select"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* ===== Doctors Grid ===== */}
      <div className="adm-doctors-grid">
        {paginatedDoctors.map(doctor => (
          <div key={doctor.id} className="adm-doctor-card">
            <div className="adm-doctor-card-header">
              <img src={doctor.avatar} alt={doctor.fullName} className="adm-doctor-avatar" />
              <button 
                className="adm-doctor-status-toggle"
                onClick={() => handleToggleStatus(doctor)}
              >
                {doctor.status === 'active' ? (
                  <FaToggleOn className="adm-toggle-active" />
                ) : (
                  <FaToggleOff className="adm-toggle-inactive" />
                )}
              </button>
            </div>

            <div className="adm-doctor-card-body">
              <h3>{doctor.fullName}</h3>
              <p className="adm-doctor-specialty">{doctor.specialty}</p>
              
              <div className="adm-doctor-rating">
                <FaStar className="adm-star-icon" />
                <span>{doctor.rating}</span>
                <span className="adm-doctor-experience">({doctor.experience})</span>
              </div>

              <div className="adm-doctor-contact">
                <div><FaEnvelope /> {doctor.email}</div>
                <div><FaPhoneAlt /> {doctor.phone}</div>
              </div>

              <div className="adm-doctor-stats">
                <div className="adm-doctor-stat">
                  <FaUsers />
                  <span>{doctor.totalPatients} patients</span>
                </div>
                <div className="adm-doctor-stat">
                  <FaDollarSign />
                  <span>{doctor.revenue}</span>
                </div>
              </div>
            </div>

            <div className="adm-doctor-card-footer">
              <button 
                className="adm-doctor-action view"
                onClick={() => handleViewDoctor(doctor)}
              >
                <FaEye />
              </button>
              <button 
                className="adm-doctor-action edit"
                onClick={() => handleEditDoctor(doctor)}
              >
                <FaEdit />
              </button>
              <button 
                className="adm-doctor-action delete"
                onClick={() => handleDeleteDoctor(doctor)}
              >
                <FaTrashAlt />
              </button>
            </div>

            <div className={`adm-doctor-status-badge ${doctor.status}`}>
              {doctor.status === 'active' ? 'Active' : 'Inactive'}
            </div>
          </div>
        ))}
      </div>

      {/* ===== Pagination ===== */}
      {totalPages > 1 && (
        <div className="adm-doctors-pagination">
          <button 
            className="adm-pagination-btn"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <FaChevronLeft />
          </button>
          
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`adm-pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          
          <button 
            className="adm-pagination-btn"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      {/* ===== Add Doctor Modal ===== */}
      {showAddModal && (
        <div className="adm-doctors-modal-overlay">
          <div className="adm-doctors-modal">
            <div className="adm-doctors-modal-header">
              <h2>Add New Doctor</h2>
              <button className="adm-doctors-modal-close" onClick={() => setShowAddModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="adm-doctors-modal-body">
              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    placeholder="Enter first name"
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="adm-doctors-input"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Enter email"
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Phone</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    className="adm-doctors-input"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Gender</label>
                  <select
                    className="adm-doctors-select"
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="adm-doctors-form-group">
                <label>Address</label>
                <input
                  type="text"
                  className="adm-doctors-input"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="Enter address"
                />
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Specialty</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    placeholder="Enter specialty"
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>License Number</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.license}
                    onChange={(e) => setFormData({...formData, license: e.target.value})}
                    placeholder="Enter license number"
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Experience</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    placeholder="e.g., 15 years"
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Consultation Fee ($)</label>
                  <input
                    type="number"
                    className="adm-doctors-input"
                    value={formData.consultationFee}
                    onChange={(e) => setFormData({...formData, consultationFee: e.target.value})}
                    placeholder="Enter fee"
                  />
                </div>
              </div>

              <div className="adm-doctors-form-group">
                <label>Working Hours</label>
                <input
                  type="text"
                  className="adm-doctors-input"
                  value={formData.workingHours}
                  onChange={(e) => setFormData({...formData, workingHours: e.target.value})}
                  placeholder="e.g., Mon-Fri: 9:00 AM - 5:00 PM"
                />
              </div>

              <div className="adm-doctors-form-group">
                <label>Status</label>
                <select
                  className="adm-doctors-select"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="adm-doctors-modal-footer">
              <button className="adm-doctors-modal-cancel" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="adm-doctors-modal-save" onClick={handleSaveNew}>
                <FaSave /> Add Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Edit Doctor Modal ===== */}
      {showEditModal && (
        <div className="adm-doctors-modal-overlay">
          <div className="adm-doctors-modal">
            <div className="adm-doctors-modal-header">
              <h2>Edit Doctor</h2>
              <button className="adm-doctors-modal-close" onClick={() => setShowEditModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="adm-doctors-modal-body">
              {/* نفس حقول الإضافة مع تعبئة البيانات */}
              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="adm-doctors-input"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Phone</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    className="adm-doctors-input"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Gender</label>
                  <select
                    className="adm-doctors-select"
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="adm-doctors-form-group">
                <label>Address</label>
                <input
                  type="text"
                  className="adm-doctors-input"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Specialty</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>License Number</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.license}
                    onChange={(e) => setFormData({...formData, license: e.target.value})}
                  />
                </div>
              </div>

              <div className="adm-doctors-form-row">
                <div className="adm-doctors-form-group">
                  <label>Experience</label>
                  <input
                    type="text"
                    className="adm-doctors-input"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  />
                </div>
                <div className="adm-doctors-form-group">
                  <label>Consultation Fee ($)</label>
                  <input
                    type="number"
                    className="adm-doctors-input"
                    value={formData.consultationFee}
                    onChange={(e) => setFormData({...formData, consultationFee: e.target.value})}
                  />
                </div>
              </div>

              <div className="adm-doctors-form-group">
                <label>Working Hours</label>
                <input
                  type="text"
                  className="adm-doctors-input"
                  value={formData.workingHours}
                  onChange={(e) => setFormData({...formData, workingHours: e.target.value})}
                />
              </div>

              <div className="adm-doctors-form-group">
                <label>Status</label>
                <select
                  className="adm-doctors-select"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="adm-doctors-modal-footer">
              <button className="adm-doctors-modal-cancel" onClick={() => setShowEditModal(false)}>
                Cancel
              </button>
              <button className="adm-doctors-modal-save" onClick={handleSaveEdit}>
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== View Doctor Modal ===== */}
      {showViewModal && selectedDoctor && (
        <div className="adm-doctors-modal-overlay">
          <div className="adm-doctors-modal view-modal">
            <div className="adm-doctors-modal-header">
              <h2>Doctor Details</h2>
              <button className="adm-doctors-modal-close" onClick={() => setShowViewModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="adm-doctors-modal-body">
              <div className="adm-doctor-view-header">
                <img src={selectedDoctor.avatar} alt={selectedDoctor.fullName} />
                <div>
                  <h3>{selectedDoctor.fullName}</h3>
                  <p>{selectedDoctor.specialty}</p>
                  <div className="adm-doctor-view-rating">
                    <FaStar /> {selectedDoctor.rating} · {selectedDoctor.experience}
                  </div>
                </div>
                <div className={`adm-doctor-view-status ${selectedDoctor.status}`}>
                  {selectedDoctor.status === 'active' ? 'Active' : 'Inactive'}
                </div>
              </div>

              <div className="adm-doctor-view-section">
                <h4>Contact Information</h4>
                <div className="adm-doctor-view-grid">
                  <div><FaEnvelope /> {selectedDoctor.email}</div>
                  <div><FaPhoneAlt /> {selectedDoctor.phone}</div>
                  <div><FaMapMarkerAlt /> {selectedDoctor.address}</div>
                </div>
              </div>

              <div className="adm-doctor-view-section">
                <h4>Personal Information</h4>
                <div className="adm-doctor-view-grid">
                  <div><FaBirthdayCake /> {new Date(selectedDoctor.dateOfBirth).toLocaleDateString()}</div>
                  <div><FaVenusMars /> {selectedDoctor.gender}</div>
                  <div><FaIdCard /> License: {selectedDoctor.license}</div>
                </div>
              </div>

              <div className="adm-doctor-view-section">
                <h4>Professional Information</h4>
                <div className="adm-doctor-view-grid">
                  <div><FaBriefcase /> {selectedDoctor.experience} experience</div>
                  <div><FaClock /> {selectedDoctor.workingHours}</div>
                  <div><FaDollarSign /> Consultation: {selectedDoctor.consultationFee}</div>
                </div>
              </div>

              <div className="adm-doctor-view-section">
                <h4>Statistics</h4>
                <div className="adm-doctor-view-stats">
                  <div className="adm-view-stat">
                    <FaUsers />
                    <span>{selectedDoctor.totalPatients} Patients</span>
                  </div>
                  <div className="adm-view-stat">
                    <FaCalendarAlt />
                    <span>{selectedDoctor.totalAppointments} Appointments</span>
                  </div>
                  <div className="adm-view-stat">
                    <FaDollarSign />
                    <span>{selectedDoctor.revenue} Revenue</span>
                  </div>
                  <div className="adm-view-stat">
                    <FaAward />
                    <span>Joined {new Date(selectedDoctor.joinedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {selectedDoctor.education && selectedDoctor.education.length > 0 && (
                <div className="adm-doctor-view-section">
                  <h4><FaGraduationCap /> Education</h4>
                  <ul className="adm-doctor-view-list">
                    {selectedDoctor.education.map((edu, index) => (
                      <li key={index}>{edu}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedDoctor.certifications && selectedDoctor.certifications.length > 0 && (
                <div className="adm-doctor-view-section">
                  <h4><FaCertificate /> Certifications</h4>
                  <ul className="adm-doctor-view-list">
                    {selectedDoctor.certifications.map((cert, index) => (
                      <li key={index}>{cert}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedDoctor.languages && selectedDoctor.languages.length > 0 && (
                <div className="adm-doctor-view-section">
                  <h4><FaLanguage /> Languages</h4>
                  <div className="adm-doctor-view-languages">
                    {selectedDoctor.languages.map((lang, index) => (
                      <span key={index} className="adm-doctor-language-tag">{lang}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="adm-doctors-modal-footer">
              <button className="adm-doctors-modal-cancel" onClick={() => setShowViewModal(false)}>
                Close
              </button>
              <button 
                className="adm-doctors-modal-save"
                onClick={() => {
                  setShowViewModal(false);
                  handleEditDoctor(selectedDoctor);
                }}
              >
                <FaEdit /> Edit Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Delete Confirmation Modal ===== */}
      {showDeleteModal && selectedDoctor && (
        <div className="adm-doctors-modal-overlay">
          <div className="adm-doctors-modal delete-modal">
            <div className="adm-doctors-modal-header">
              <h2>Delete Doctor</h2>
              <button className="adm-doctors-modal-close" onClick={() => setShowDeleteModal(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="adm-doctors-modal-body">
              <div className="adm-delete-warning">
                <FaExclamationCircle className="adm-warning-icon" />
                <p>Are you sure you want to delete <strong>{selectedDoctor.fullName}</strong>?</p>
              </div>
              <p className="adm-delete-note">This action cannot be undone. All data associated with this doctor will be permanently removed.</p>
            </div>

            <div className="adm-doctors-modal-footer">
              <button className="adm-doctors-modal-cancel" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
              <button className="adm-doctors-modal-delete" onClick={handleConfirmDelete}>
                <FaTrashAlt /> Delete Doctor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDoctors;