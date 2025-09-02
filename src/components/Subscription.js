import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Subscription.css';

const Subscription = () => {
  const navigate = useNavigate();
  const [subscriptionData] = useState({
    paidBalance: 1000,
    currency: 'EGP',
    subscriptionConfirmationDate: '2025-08-30',
    subscriptionRenewalDate: '2025-09-30',
    planType: 'Premium',
    status: 'Active',
    autoRenewal: true
  });

  const handleBackToPortal = () => {
    navigate('/');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilRenewal = () => {
    const today = new Date();
    const renewalDate = new Date(subscriptionData.subscriptionRenewalDate);
    const diffTime = renewalDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return '#10b981';
      case 'expired':
        return '#ef4444';
      case 'pending':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="subscription-page">
      {/* Header Section */}
      <div className="subscription-header">
        <button className="back-btn" onClick={handleBackToPortal}>
          <span className="btn-icon">←</span>
          Back to Portal
        </button>
        <div className="header-content">
          <h1>Subscription Plan</h1>
          <p>Manage your subscription and view payment details</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="subscription-content">
        {/* Current Plan Overview */}
        <div className="plan-overview-card">
          <div className="plan-header">
            <div className="plan-info">
              <span className="plan-icon">💎</span>
              <div>
                <h2>{subscriptionData.planType} Plan</h2>
                <p className="plan-description">Full access to all premium features</p>
              </div>
            </div>
            <div className="plan-status">
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(subscriptionData.status) }}
              >
                {subscriptionData.status}
              </span>
            </div>
          </div>
          
          <div className="plan-price">
            <span className="price-amount">{subscriptionData.paidBalance}</span>
            <span className="price-currency">{subscriptionData.currency}</span>
            <span className="price-period">per month</span>
          </div>
        </div>

        {/* Key Information Cards */}
        <div className="info-cards-grid">
          {/* Paid Balance Card */}
          <div className="info-card balance-card">
            <div className="card-header">
              <span className="card-icon">💰</span>
              <h3>Paid Balance</h3>
            </div>
            <div className="card-content">
              <div className="balance-amount">
                <span className="amount">{subscriptionData.paidBalance}</span>
                <span className="currency">{subscriptionData.currency}</span>
              </div>
              <p className="balance-description">Monthly subscription fee</p>
            </div>
          </div>

          {/* Confirmation Date Card */}
          <div className="info-card confirmation-card">
            <div className="card-header">
              <span className="card-icon">✅</span>
              <h3>Confirmation Date</h3>
            </div>
            <div className="card-content">
              <div className="date-display">
                <span className="date-value">{formatDate(subscriptionData.subscriptionConfirmationDate)}</span>
              </div>
              <p className="date-description">When your subscription was activated</p>
            </div>
          </div>

          {/* Renewal Date Card */}
          <div className="info-card renewal-card">
            <div className="card-header">
              <span className="card-icon">🔄</span>
              <h3>Renewal Date</h3>
            </div>
            <div className="card-content">
              <div className="date-display">
                <span className="date-value">{formatDate(subscriptionData.subscriptionRenewalDate)}</span>
                <span className="days-remaining">
                  {getDaysUntilRenewal()} days remaining
                </span>
              </div>
              <p className="date-description">
                {subscriptionData.autoRenewal ? 'Auto-renewal enabled' : 'Manual renewal required'}
              </p>
            </div>
          </div>
        </div>

        {/* Subscription Details */}
        <div className="subscription-details-card">
          <div className="details-header">
            <span className="details-icon">📋</span>
            <h3>Subscription Details</h3>
          </div>
          
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Plan Type</span>
              <span className="detail-value">{subscriptionData.planType}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <span className="detail-value">
                <span 
                  className="status-indicator"
                  style={{ backgroundColor: getStatusColor(subscriptionData.status) }}
                ></span>
                {subscriptionData.status}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Auto-Renewal</span>
              <span className="detail-value">
                {subscriptionData.autoRenewal ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Payment Method</span>
              <span className="detail-value">Cash/Bank Transfer</span>
            </div>
          </div>
        </div>

        {/* Premium Features */}
        <div className="features-card">
          <div className="features-header">
            <span className="features-icon">✨</span>
            <h3>Premium Features Included</h3>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">🎯</span>
              <span className="feature-text">Priority Support</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💾</span>
              <span className="feature-text">Extended Storage</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span className="feature-text">Analytics Dashboard</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <span className="feature-text">Advanced QR Features</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎨</span>
              <span className="feature-text">Custom Themes</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📲</span>
              <span className="feature-text">Mobile App Access</span>
            </div>
          </div>
        </div>

        {/* Payment Instructions */}
        <div className="payment-instructions-card">
          <div className="instructions-header">
            <span className="instructions-icon">💳</span>
            <h3>Payment Instructions</h3>
          </div>
          
          <div className="instructions-steps">
            <div className="step-item">
              <span className="step-number">1</span>
              <div className="step-content">
                <h4>Submit Request</h4>
                <p>Click "Request Subscription" to submit your details</p>
              </div>
            </div>
            <div className="step-item">
              <span className="step-number">2</span>
              <div className="step-content">
                <h4>Make Payment</h4>
                <p>Pay the subscription fee in cash or by bank transfer</p>
              </div>
            </div>
            <div className="step-item">
              <span className="step-number">3</span>
              <div className="step-content">
                <h4>Verification</h4>
                <p>Provide your email to the administrator for verification</p>
              </div>
            </div>
            <div className="step-item">
              <span className="step-number">4</span>
              <div className="step-content">
                <h4>Activation</h4>
                <p>Administrator will activate your subscription</p>
              </div>
            </div>
            <div className="step-item">
              <span className="step-number">5</span>
              <div className="step-content">
                <h4>Confirmation</h4>
                <p>Receive confirmation email once activated</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="btn-secondary">
            <span className="btn-icon">📧</span>
            Contact Support
          </button>
          <button className="btn-primary">
            <span className="btn-icon">💎</span>
            Request Subscription
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
