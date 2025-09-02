import React, { useState } from 'react';
import './SupervisorDashboard.css';

const SupervisorDashboard = () => {
  const [returnDate, setReturnDate] = useState('');
  const [firstAppointmentCount, setFirstAppointmentCount] = useState(0);
  const [secondAppointmentCount, setSecondAppointmentCount] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedStudent, setScannedStudent] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentData, setPaymentData] = useState({
    email: '',
    paymentMethod: 'credit_card',
    amount: ''
  });

  const incrementFirst = () => setFirstAppointmentCount(firstAppointmentCount + 1);
  const decrementFirst = () => setFirstAppointmentCount(Math.max(0, firstAppointmentCount - 1));
  const incrementSecond = () => setSecondAppointmentCount(secondAppointmentCount + 1);
  const decrementSecond = () => setSecondAppointmentCount(Math.max(0, secondAppointmentCount - 1));

  const mockStudents = [
    { id: 1, name: 'Ahmed Hassan', status: 'Present', time: '08:30 AM', qrScanned: true },
    { id: 2, name: 'Sarah Johnson', status: 'Present', time: '08:45 AM', qrScanned: true },
    { id: 3, name: 'Mohammed Ali', status: 'Late', time: '09:15 AM', qrScanned: true },
    { id: 4, name: 'Lisa Chen', status: 'Absent', time: 'N/A', qrScanned: false },
  ];

  const totalStudents = mockStudents.length;
  const presentStudents = mockStudents.filter(s => s.status === 'Present').length;
  const lateStudents = mockStudents.filter(s => s.status === 'Late').length;
  const absentStudents = mockStudents.filter(s => s.status === 'Absent').length;

  // Mock student data for QR scanning
  const mockScannedStudent = {
    id: 'STU001',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@university.edu',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    college: 'Computer Science',
    year: '3rd Year',
    attendanceRate: 85,
    lastAttendance: '2024-01-15',
    subscriptionStatus: 'Active',
    subscriptionExpiry: '2024-12-31'
  };

  const handleStartScanning = () => {
    setIsScanning(true);
    setActiveTab('qr-scanner');
  };

  const handleQRCodeScanned = () => {
    // Simulate QR code scanning
    setTimeout(() => {
      setScannedStudent(mockScannedStudent);
      setIsScanning(false);
      setActiveTab('student-details');
    }, 2000);
  };

  const handleAttendanceRegistration = () => {
    // Simulate attendance registration
    alert(`Attendance registered for ${scannedStudent.name} at ${new Date().toLocaleTimeString()}`);
  };

  const handleSubscriptionPayment = () => {
    setShowPaymentForm(true);
    setPaymentData({ ...paymentData, email: scannedStudent.email });
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    // Simulate payment processing
    alert(`Payment of $${paymentData.amount} processed successfully for ${scannedStudent.name}`);
    setShowPaymentForm(false);
    setPaymentData({ email: '', paymentMethod: 'credit_card', amount: '' });
  };

  const handleBackToScanner = () => {
    setScannedStudent(null);
    setShowPaymentForm(false);
    setActiveTab('qr-scanner');
  };

  const handleBackToOverview = () => {
    setScannedStudent(null);
    setShowPaymentForm(false);
    setActiveTab('overview');
  };

  return (
    <div className="supervisor-dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Supervisor Dashboard</h1>
          <p>Manage student attendance, QR scanning, and return schedules</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <span className="btn-icon">📊</span>
            Export Report
          </button>
          <button className="btn-secondary">
            <span className="btn-icon">⚙️</span>
            Settings
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-value">{totalStudents}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{presentStudents}</div>
            <div className="stat-label">Present</div>
          </div>
        </div>
        <div className="stat-card warning">
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <div className="stat-value">{lateStudents}</div>
            <div className="stat-label">Late</div>
          </div>
        </div>
        <div className="stat-card danger">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <div className="stat-value">{absentStudents}</div>
            <div className="stat-label">Absent</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'qr-scanner' ? 'active' : ''}`}
          onClick={() => setActiveTab('qr-scanner')}
        >
          📱 QR Scanner
        </button>
        <button 
          className={`nav-tab ${activeTab === 'return-schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('return-schedule')}
        >
          🕒 Return Schedule
        </button>
        {scannedStudent && (
          <button 
            className={`nav-tab ${activeTab === 'student-details' ? 'active' : ''}`}
            onClick={() => setActiveTab('student-details')}
          >
            👤 Student Details
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-content">
            <div className="content-grid">
              {/* QR Scanner Card */}
              <div className="content-card qr-scanner-card">
                <div className="card-header">
                  <span className="card-icon">📱</span>
                  <h3>QR Code Scanner</h3>
                </div>
                <div className="scanner-interface">
                  <div className="scanner-placeholder">
                    <div className="scanner-icon">🔲</div>
                    <p>Scanner Ready</p>
                  </div>
                  <button className="scan-button" onClick={handleStartScanning}>
                    <span className="btn-icon">📷</span>
                    Start Scanning
                  </button>
                </div>
                <div className="scanner-stats">
                  <div className="stat-item">
                    <span className="stat-number">{mockStudents.filter(s => s.qrScanned).length}</span>
                    <span className="stat-text">Scanned Today</span>
                  </div>
                </div>
              </div>

              {/* Student List Card */}
              <div className="content-card student-list-card">
                <div className="card-header">
                  <span className="card-icon">👥</span>
                  <h3>Today's Attendance</h3>
                </div>
                <div className="student-list">
                  {mockStudents.map(student => (
                    <div key={student.id} className={`student-item ${student.status.toLowerCase()}`}>
                      <div className="student-avatar">
                        {student.name.charAt(0)}
                      </div>
                      <div className="student-info">
                        <div className="student-name">{student.name}</div>
                        <div className="student-status">
                          <span className={`status-badge ${student.status.toLowerCase()}`}>
                            {student.status}
                          </span>
                          <span className="student-time">{student.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'qr-scanner' && (
          <div className="qr-scanner-content">
            <div className="scanner-fullscreen">
              <div className="scanner-header">
                <h3>QR Code Scanner</h3>
                <p>Point camera at student QR code to scan</p>
              </div>
              
              {isScanning ? (
                <div className="scanner-active">
                  <div className="scanner-viewfinder">
                    <div className="viewfinder-frame">
                      <div className="corner top-left"></div>
                      <div className="corner top-right"></div>
                      <div className="corner bottom-left"></div>
                      <div className="corner bottom-right"></div>
                    </div>
                    <div className="scan-line"></div>
                  </div>
                  <div className="scanning-status">
                    <div className="scanning-spinner"></div>
                    <p>Scanning QR Code...</p>
                  </div>
                  <button className="scan-simulate-btn" onClick={handleQRCodeScanned}>
                    Simulate QR Scan
                  </button>
                </div>
              ) : (
                <div className="scanner-ready">
                  <div className="scanner-placeholder-large">
                    <div className="scanner-icon-large">📱</div>
                    <p>Scanner Ready</p>
                    <button className="start-scan-btn" onClick={handleStartScanning}>
                      Start Scanning
                    </button>
                  </div>
                </div>
              )}
              
              <div className="scanner-controls">
                <button className="control-btn">
                  <span className="btn-icon">📷</span>
                  Switch Camera
                </button>
                <button className="control-btn">
                  <span className="btn-icon">💡</span>
                  Flash
                </button>
                <button className="control-btn" onClick={handleBackToOverview}>
                  <span className="btn-icon">❌</span>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'student-details' && scannedStudent && (
          <div className="student-details-content">
            <div className="student-profile">
              <div className="profile-header">
                <button className="back-btn" onClick={handleBackToScanner}>
                  <span className="btn-icon">←</span>
                  Back to Scanner
                </button>
                <h3>Student Information</h3>
              </div>
              
              <div className="profile-content">
                <div className="student-photo-section">
                  <div className="student-photo">
                    <img 
                      src={scannedStudent.photo} 
                      alt={scannedStudent.name}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="photo-fallback">
                      {scannedStudent.name.charAt(0)}
                    </div>
                  </div>
                  <div className="student-basic-info">
                    <h2>{scannedStudent.name}</h2>
                    <p className="student-email">{scannedStudent.email}</p>
                    <div className="student-details-grid">
                      <div className="detail-item">
                        <span className="detail-label">Student ID:</span>
                        <span className="detail-value">{scannedStudent.id}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">College:</span>
                        <span className="detail-value">{scannedStudent.college}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Year:</span>
                        <span className="detail-value">{scannedStudent.year}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Attendance Rate:</span>
                        <span className="detail-value">{scannedStudent.attendanceRate}%</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="action-buttons">
                  <button className="action-btn attendance-btn" onClick={handleAttendanceRegistration}>
                    <span className="btn-icon">✅</span>
                    Register Attendance
                  </button>
                  <button className="action-btn payment-btn" onClick={handleSubscriptionPayment}>
                    <span className="btn-icon">💳</span>
                    Subscription Payment
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            {showPaymentForm && (
              <div className="payment-form-overlay">
                <div className="payment-form">
                  <div className="payment-header">
                    <h4>Subscription Payment</h4>
                    <button 
                      className="close-payment-btn"
                      onClick={() => setShowPaymentForm(false)}
                    >
                      ×
                    </button>
                  </div>
                  
                  <form onSubmit={handlePaymentSubmit}>
                    <div className="form-group">
                      <label htmlFor="paymentEmail">Email</label>
                      <input
                        type="email"
                        id="paymentEmail"
                        value={paymentData.email}
                        onChange={(e) => setPaymentData({...paymentData, email: e.target.value})}
                        required
                        className="payment-input"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="paymentMethod">Payment Method</label>
                      <select
                        id="paymentMethod"
                        value={paymentData.paymentMethod}
                        onChange={(e) => setPaymentData({...paymentData, paymentMethod: e.target.value})}
                        className="payment-input"
                      >
                        <option value="credit_card">Credit Card</option>
                        <option value="debit_card">Debit Card</option>
                        <option value="bank_transfer">Bank Transfer</option>
                        <option value="digital_wallet">Digital Wallet</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="paymentAmount">Amount ($)</label>
                      <input
                        type="number"
                        id="paymentAmount"
                        value={paymentData.amount}
                        onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        required
                        className="payment-input"
                      />
                    </div>
                    
                    <div className="payment-actions">
                      <button type="button" className="cancel-payment-btn" onClick={() => setShowPaymentForm(false)}>
                        Cancel
                      </button>
                      <button type="submit" className="confirm-payment-btn">
                        Confirm Payment
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'return-schedule' && (
          <div className="return-schedule-content">
            <div className="schedule-header">
              <h3>Return Schedule Management</h3>
              <p>Set and manage student return dates and appointment slots</p>
            </div>
            
            <div className="schedule-form">
              <div className="form-group">
                <label htmlFor="returnDate">Return Date</label>
                <div className="input-group">
                  <input
                    type="date"
                    id="returnDate"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="date-input"
                  />
                  <button className="add-date-btn">
                    <span className="btn-icon">➕</span>
                    Add Date
                  </button>
                </div>
              </div>
            </div>

            <div className="appointment-slots">
              <h4>Appointment Slots</h4>
              <div className="slots-container">
                <div className="appointment-slot first-slot">
                  <div className="slot-header">
                    <span className="slot-time">2:50 PM</span>
                    <span className="slot-label">First Appointment</span>
                  </div>
                  <div className="slot-counter">
                    <button onClick={decrementFirst} className="counter-btn">
                      <span>−</span>
                    </button>
                    <span className="counter-value">{firstAppointmentCount}</span>
                    <button onClick={incrementFirst} className="counter-btn">
                      <span>+</span>
                    </button>
                  </div>
                  <div className="slot-status">
                    {firstAppointmentCount > 0 ? 'Active' : 'Inactive'}
                  </div>
                </div>

                <div className="appointment-slot second-slot">
                  <div className="slot-header">
                    <span className="slot-time">4:00 PM</span>
                    <span className="slot-label">Second Appointment</span>
                  </div>
                  <div className="slot-counter">
                    <button onClick={decrementSecond} className="counter-btn">
                      <span>−</span>
                    </button>
                    <span className="counter-value">{secondAppointmentCount}</span>
                    <button onClick={incrementSecond} className="counter-btn">
                      <span>+</span>
                    </button>
                  </div>
                  <div className="slot-status">
                    {secondAppointmentCount > 0 ? 'Active' : 'Inactive'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupervisorDashboard;
