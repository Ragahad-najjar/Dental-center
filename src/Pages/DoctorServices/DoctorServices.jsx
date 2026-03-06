import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTooth, 
  FaEdit, 
  FaTrashAlt, 
  FaPlus, 
  FaSave, 
  FaTimes,
  FaSearch,
  FaFilter,
  FaClock,
  FaDollarSign,
  FaStar,
  FaEye,
  FaToggleOn,
  FaToggleOff,
  FaChevronUp,
  FaChevronDown,
  FaExclamationCircle
} from 'react-icons/fa';
import './DoctorServices.css';

const DoctorServices = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // ==================== بيانات الخدمات ====================
  const [services, setServices] = useState([
    {
      id: 1,
      name: 'Teeth Cleaning',
      category: 'Preventive',
      description: 'Professional cleaning to remove plaque and tartar',
      duration: '30 min',
      price: '$79',
      status: 'active',
      popularity: 98,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=100&h=100&fit=crop',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Root Canal',
      category: 'Restorative',
      description: 'Treatment to repair and save damaged tooth',
      duration: '60 min',
      price: '$499',
      status: 'active',
      popularity: 85,
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14e3f99?w=100&h=100&fit=crop',
      createdAt: '2024-01-10'
    },
    {
      id: 3,
      name: 'Dental Implant',
      category: 'Surgical',
      description: 'Permanent solution for missing teeth',
      duration: '90 min',
      price: '$999',
      status: 'active',
      popularity: 92,
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=100&h=100&fit=crop',
      createdAt: '2024-01-05'
    },
    {
      id: 4,
      name: 'Teeth Whitening',
      category: 'Cosmetic',
      description: 'Professional whitening for brighter smile',
      duration: '45 min',
      price: '$199',
      status: 'active',
      popularity: 95,
      image: 'https://images.unsplash.com/photo-1598256989805-4c8c8b9a8b9a?w=100&h=100&fit=crop',
      createdAt: '2024-01-20'
    },
    {
      id: 5,
      name: 'Orthodontics',
      category: 'Cosmetic',
      description: 'Braces and aligners for teeth straightening',
      duration: '60 min',
      price: '$1499',
      status: 'inactive',
      popularity: 78,
      image: 'https://images.unsplash.com/photo-1598256989805-4c8c8b9a8b9a?w=100&h=100&fit=crop',
      createdAt: '2024-01-18'
    },
    {
      id: 6,
      name: 'Filling',
      category: 'Restorative',
      description: 'Tooth-colored fillings for cavities',
      duration: '45 min',
      price: '$150',
      status: 'active',
      popularity: 88,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=100&h=100&fit=crop',
      createdAt: '2024-01-12'
    }
  ]);

  // ==================== بيانات النموذج ====================
  const [formData, setFormData] = useState({
    name: '',
    category: 'Preventive',
    description: '',
    duration: '30 min',
    price: '',
    status: 'active'
  });

  // ==================== إحصائيات الخدمات ====================
  const stats = [
    {
      label: 'Total Services',
      value: services.length,
      icon: <FaTooth />,
      color: 'blue'
    },
    {
      label: 'Active Services',
      value: services.filter(s => s.status === 'active').length,
      icon: <FaToggleOn />,
      color: 'green'
    },
    {
      label: 'Categories',
      value: [...new Set(services.map(s => s.category))].length,
      icon: <FaFilter />,
      color: 'purple'
    },
    {
      label: 'Most Popular',
      value: services.reduce((max, s) => s.popularity > max.popularity ? s : max, services[0]).name,
      icon: <FaStar />,
      color: 'orange'
    }
  ];

  // ==================== فئات الخدمات ====================
  const categories = ['all', ...new Set(services.map(s => s.category))];

  // ==================== دوال المساعدة ====================
  const handleAddService = () => {
    setFormData({
      name: '',
      category: 'Preventive',
      description: '',
      duration: '30 min',
      price: '',
      status: 'active'
    });
    setShowAddModal(true);
  };

  const handleEditService = (service) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      category: service.category,
      description: service.description,
      duration: service.duration,
      price: service.price.replace('$', ''),
      status: service.status
    });
    setShowEditModal(true);
  };

  const handleDeleteService = (service) => {
    setSelectedService(service);
    setShowDeleteModal(true);
  };

  const handleSaveNew = () => {
    const newService = {
      id: services.length + 1,
      name: formData.name,
      category: formData.category,
      description: formData.description,
      duration: formData.duration,
      price: `$${formData.price}`,
      status: formData.status,
      popularity: 0,
      image: `https://ui-avatars.com/api/?name=${formData.name.replace(' ', '+')}&background=2563eb&color=fff`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setServices([...services, newService]);
    setShowAddModal(false);
    setSuccessMessage('Service added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleSaveEdit = () => {
    setServices(services.map(s => 
      s.id === selectedService.id ? {
        ...s,
        name: formData.name,
        category: formData.category,
        description: formData.description,
        duration: formData.duration,
        price: `$${formData.price}`,
        status: formData.status
      } : s
    ));
    setShowEditModal(false);
    setSuccessMessage('Service updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleConfirmDelete = () => {
    setServices(services.filter(s => s.id !== selectedService.id));
    setShowDeleteModal(false);
    setSuccessMessage('Service deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleToggleStatus = (service) => {
    setServices(services.map(s => 
      s.id === service.id ? {
        ...s,
        status: s.status === 'active' ? 'inactive' : 'active'
      } : s
    ));
    setSuccessMessage(`Service ${service.status === 'active' ? 'deactivated' : 'activated'}!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // فلترة الخدمات
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' ? true : service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Preventive': return '#10b981';
      case 'Restorative': return '#f59e0b';
      case 'Cosmetic': return '#8b5cf6';
      case 'Surgical': return '#ef4444';
      default: return '#64748b';
    }
  };

  return (
    <div className="ds-page">
      {/* Success Message */}
      {successMessage && (
        <div className="ds-success-message">
          <FaCheckCircle /> {successMessage}
        </div>
      )}

      {/* ===== Header ===== */}
      <div className="ds-header">
        <div>
          <h1 className="ds-title">Services Management</h1>
          <p className="ds-subtitle">Manage your clinic services and pricing</p>
        </div>
        
        <button onClick={handleAddService} className="ds-add-btn">
          <FaPlus /> Add New Service
        </button>
      </div>

      {/* ===== Stats Cards ===== */}
      <div className="ds-stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`ds-stat-card ${stat.color}`}>
            <div className="ds-stat-icon">{stat.icon}</div>
            <div className="ds-stat-content">
              <span className="ds-stat-value">{stat.value}</span>
              <span className="ds-stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Filters ===== */}
      <div className="ds-filters">
        <div className="ds-search-box">
          <FaSearch className="ds-search-icon" />
          <input 
            type="text" 
            placeholder="Search services..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ds-search-input"
          />
        </div>
        
        <div className="ds-category-filter">
          <FaFilter className="ds-filter-icon" />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="ds-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ===== Services Grid ===== */}
      <div className="ds-services-grid">
        {filteredServices.map(service => (
          <div key={service.id} className="ds-service-card">
            <div className="ds-card-header">
              <img src={service.image} alt={service.name} className="ds-service-image" />
              <div className="ds-service-info">
                <h3>{service.name}</h3>
                <span 
                  className="ds-category-badge"
                  style={{ backgroundColor: getCategoryColor(service.category) }}
                >
                  {service.category}
                </span>
              </div>
              <button 
                className="ds-status-toggle"
                /* onClick={() => handleToggleStatus(service)}
                title={service.status === 'active' ? 'Deactivate' : 'Activate'} */
              >
                {service.status === 'active' ? (
                  <FaToggleOn className="ds-toggle-active" />
                ) : (
                  <FaToggleOff className="ds-toggle-inactive" />
                )}
              </button>
            </div>

            <p className="ds-service-description">{service.description}</p>

            <div className="ds-service-details">
              <div className="ds-detail-item">
                <FaClock className="ds-detail-icon" />
                <span>{service.duration}</span>
              </div>
              <div className="ds-detail-item">
                <FaDollarSign className="ds-detail-icon" />
                <span className="ds-price">{service.price}</span>
              </div>
              <div className="ds-detail-item">
                <FaStar className="ds-detail-icon star" />
                <span>{service.popularity}%</span>
              </div>
            </div>

            <div className="ds-card-footer">
              <div className="ds-card-actions">
                <button 
                  className="ds-action-btn edit"
                  onClick={() => handleEditService(service)}
                  title="Edit"
                >
                  <FaEdit />
                </button>
                <button 
                  className="ds-action-btn delete"
                  onClick={() => handleDeleteService(service)}
                  title="Delete"
                >
                  <FaTrashAlt />
                </button>
                <button className="ds-action-btn view" title="View Details">
                  <FaEye />
                </button>
              </div>
              <span className="ds-date">Added {service.createdAt}</span>
            </div>

            <div className={`ds-status-badge ${service.status}`}>
              {service.status === 'active' ? 'Active' : 'Inactive'}
            </div>
          </div>
        ))}

        {filteredServices.length === 0 && (
          <div className="ds-empty">
            <FaExclamationCircle className="ds-empty-icon" />
            <h3>No services found</h3>
            <p>Try adjusting your search or add a new service</p>
          </div>
        )}
      </div>

      {/* ===== Add Service Modal ===== */}
      {showAddModal && (
        <div className="ds-modal-overlay">
          <div className="ds-modal">
            <div className="ds-modal-header">
              <h3>Add New Service</h3>
              <button className="ds-modal-close" onClick={() => setShowAddModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="ds-modal-body">
              <div className="ds-form-group">
                <label>Service Name</label>
                <input 
                  type="text"
                  className="ds-input"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Teeth Whitening"
                />
              </div>

              <div className="ds-form-row">
                <div className="ds-form-group">
                  <label>Category</label>
                  <select 
                    className="ds-select"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="Preventive">Preventive</option>
                    <option value="Restorative">Restorative</option>
                    <option value="Cosmetic">Cosmetic</option>
                    <option value="Surgical">Surgical</option>
                  </select>
                </div>

                <div className="ds-form-group">
                  <label>Duration</label>
                  <select 
                    className="ds-select"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  >
                    <option value="15 min">15 min</option>
                    <option value="30 min">30 min</option>
                    <option value="45 min">45 min</option>
                    <option value="60 min">60 min</option>
                    <option value="90 min">90 min</option>
                  </select>
                </div>
              </div>

              <div className="ds-form-row">
                <div className="ds-form-group">
                  <label>Price ($)</label>
                  <input 
                    type="number"
                    className="ds-input"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder="199"
                  />
                </div>

                <div className="ds-form-group">
                  <label>Status</label>
                  <select 
                    className="ds-select"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="ds-form-group">
                <label>Description</label>
                <textarea 
                  className="ds-textarea"
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the service..."
                />
              </div>
            </div>

            <div className="ds-modal-footer">
              <button className="ds-modal-cancel" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="ds-modal-save" onClick={handleSaveNew}>
                <FaSave /> Save Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Edit Service Modal ===== */}
      {showEditModal && (
        <div className="ds-modal-overlay">
          <div className="ds-modal">
            <div className="ds-modal-header">
              <h3>Edit Service</h3>
              <button className="ds-modal-close" onClick={() => setShowEditModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="ds-modal-body">
              <div className="ds-form-group">
                <label>Service Name</label>
                <input 
                  type="text"
                  className="ds-input"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="ds-form-row">
                <div className="ds-form-group">
                  <label>Category</label>
                  <select 
                    className="ds-select"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="Preventive">Preventive</option>
                    <option value="Restorative">Restorative</option>
                    <option value="Cosmetic">Cosmetic</option>
                    <option value="Surgical">Surgical</option>
                  </select>
                </div>

                <div className="ds-form-group">
                  <label>Duration</label>
                  <select 
                    className="ds-select"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  >
                    <option value="15 min">15 min</option>
                    <option value="30 min">30 min</option>
                    <option value="45 min">45 min</option>
                    <option value="60 min">60 min</option>
                    <option value="90 min">90 min</option>
                  </select>
                </div>
              </div>

              <div className="ds-form-row">
                <div className="ds-form-group">
                  <label>Price ($)</label>
                  <input 
                    type="number"
                    className="ds-input"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>

                <div className="ds-form-group">
                  <label>Status</label>
                  <select 
                    className="ds-select"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="ds-form-group">
                <label>Description</label>
                <textarea 
                  className="ds-textarea"
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>

            <div className="ds-modal-footer">
              <button className="ds-modal-cancel" onClick={() => setShowEditModal(false)}>
                Cancel
              </button>
              <button className="ds-modal-save" onClick={handleSaveEdit}>
                <FaSave /> Update Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Delete Confirmation Modal ===== */}
      {showDeleteModal && selectedService && (
        <div className="ds-modal-overlay">
          <div className="ds-modal" style={{ maxWidth: '400px' }}>
            <div className="ds-modal-header">
              <h3>Delete Service</h3>
              <button className="ds-modal-close" onClick={() => setShowDeleteModal(false)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="ds-modal-body">
              <div className="ds-delete-warning">
                <FaExclamationCircle className="ds-warning-icon" />
                <p>Are you sure you want to delete <strong>{selectedService.name}</strong>?</p>
              </div>
              <p className="ds-delete-note">This action cannot be undone.</p>
            </div>

            <div className="ds-modal-footer">
              <button className="ds-modal-cancel" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
              <button className="ds-modal-delete" onClick={handleConfirmDelete}>
                <FaTrashAlt /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorServices;