import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentRegistration.css';

const StudentRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    college: '',
    grade: '',
    major: '',
    streetAddress: '',
    buildingNumber: '',
    fullAddress: '',
    profilePhoto: null
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      profilePhoto: file
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
    alert('Registration submitted successfully! Your QR code will be generated.');
    // Here you would typically send the data to your backend
  };

  const handleBackToPortal = () => {
    navigate('/');
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepIndicator = () => (
    <div className="step-indicator">
      {Array.from({ length: totalSteps }, (_, index) => (
        <div
          key={index}
          className={`step ${index + 1 <= currentStep ? 'active' : ''} ${index + 1 === currentStep ? 'current' : ''}`}
        >
          <span className="step-number">{index + 1}</span>
          <span className="step-label">
            {index === 0 && 'Personal'}
            {index === 1 && 'Academic'}
            {index === 2 && 'Address'}
            {index === 3 && 'Photo'}
          </span>
        </div>
      ))}
    </div>
  );

  const renderPersonalInfo = () => (
    <div className="form-section">
      <div className="section-header">
        <span className="section-icon">👤</span>
        <h2>Personal Information</h2>
        <p>Please provide your basic personal details</p>
      </div>
      
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number *</label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            placeholder="(123) 456-7890"
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group full-width">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
            required
            className="form-input"
          />
        </div>
      </div>
    </div>
  );

  const renderAcademicInfo = () => (
    <div className="form-section">
      <div className="section-header">
        <span className="section-icon">🎓</span>
        <h2>Academic Information</h2>
        <p>Tell us about your academic background</p>
      </div>
      
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="college">College *</label>
          <input
            type="text"
            id="college"
            name="college"
            value={formData.college}
            onChange={handleInputChange}
            placeholder="Enter your college name"
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="grade">Grade Level *</label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleInputChange}
            required
            className="form-input"
          >
            <option value="">Select Grade Level</option>
            <option value="freshman">Freshman</option>
            <option value="sophomore">Sophomore</option>
            <option value="junior">Junior</option>
            <option value="senior">Senior</option>
            <option value="graduate">Graduate</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="major">Major/Field of Study *</label>
          <input
            type="text"
            id="major"
            name="major"
            value={formData.major}
            onChange={handleInputChange}
            placeholder="Enter your major"
            required
            className="form-input"
          />
        </div>
      </div>
    </div>
  );

  const renderAddressInfo = () => (
    <div className="form-section">
      <div className="section-header">
        <span className="section-icon">📍</span>
        <h2>Address Information</h2>
        <p>Please provide your current address details</p>
      </div>
      
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="streetAddress">Street Address *</label>
          <input
            type="text"
            id="streetAddress"
            name="streetAddress"
            value={formData.streetAddress}
            onChange={handleInputChange}
            placeholder="Enter your street address"
            required
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="buildingNumber">Building/Apt Number</label>
          <input
            type="text"
            id="buildingNumber"
            name="buildingNumber"
            value={formData.buildingNumber}
            onChange={handleInputChange}
            placeholder="Apt, Suite, etc."
            className="form-input"
          />
        </div>
        
        <div className="form-group full-width">
          <label htmlFor="fullAddress">Full Address</label>
          <textarea
            id="fullAddress"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleInputChange}
            placeholder="City, State, ZIP Code, Country"
            className="form-textarea"
            rows="3"
          />
        </div>
      </div>
    </div>
  );

  const renderProfilePhoto = () => (
    <div className="form-section">
      <div className="section-header">
        <span className="section-icon">📷</span>
        <h2>Profile Photo</h2>
        <p>Upload a clear photo for your student profile</p>
      </div>
      
      <div className="photo-upload-section">
        <div className="photo-preview">
          {formData.profilePhoto ? (
            <img
              src={URL.createObjectURL(formData.profilePhoto)}
              alt="Profile preview"
              className="photo-preview-img"
            />
          ) : (
            <div className="photo-placeholder">
              <span className="placeholder-icon">👤</span>
              <p>No photo selected</p>
            </div>
          )}
        </div>
        
        <div className="photo-upload-controls">
          <label htmlFor="profilePhoto" className="upload-btn">
            <span className="upload-icon">📁</span>
            Choose Photo
          </label>
          <input
            type="file"
            id="profilePhoto"
            name="profilePhoto"
            accept="image/png, image/jpeg, image/gif"
            onChange={handleFileChange}
            className="file-input"
          />
          <p className="upload-hint">PNG, JPG, GIF up to 10MB</p>
        </div>
      </div>
    </div>
  );

  const renderFormContent = () => {
    switch (currentStep) {
      case 1:
        return renderPersonalInfo();
      case 2:
        return renderAcademicInfo();
      case 3:
        return renderAddressInfo();
      case 4:
        return renderProfilePhoto();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <div className="student-registration">
      {/* Header Section */}
      <div className="registration-header">
        <button className="back-btn" onClick={handleBackToPortal}>
          <span className="btn-icon">←</span>
          Back to Portal
        </button>
        <div className="header-content">
          <h1>Student Registration</h1>
          <p>Complete your registration to get your student QR code</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="registration-content">
        <div className="registration-card">
          {/* Step Indicator */}
          {renderStepIndicator()}
          
          {/* Form Content */}
          <form onSubmit={handleSubmit} className="registration-form">
            {renderFormContent()}
            
            {/* Navigation Buttons */}
            <div className="form-navigation">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="nav-btn prev-btn"
                >
                  <span className="btn-icon">←</span>
                  Previous
                </button>
              )}
              
              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="nav-btn next-btn"
                >
                  Next
                  <span className="btn-icon">→</span>
                </button>
              ) : (
                <button type="submit" className="submit-btn">
                  <span className="btn-icon">🎯</span>
                  Generate Student QR Code
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
