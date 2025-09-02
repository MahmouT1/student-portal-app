import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NewStudentPortal.css';

function NewStudentPortal() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="new-student-portal">
      {/* Hamburger Menu Icon */}
      <div className="hamburger-menu" onClick={toggleSidebar}>
        <div className="hamburger-line"></div>
        <div className="hamburger-line"></div>
        <div className="hamburger-line"></div>
      </div>

      {/* Sidebar */}
      <aside 
        className={`sidebar ${isSidebarOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: isSidebarOpen ? '0' : '-300px',
          width: '300px',
          height: '100vh',
          background: 'linear-gradient(180deg, #8B5CF6 0%, #6D28D9 100%)',
          zIndex: 1001,
          transition: 'left 0.3s ease',
          boxShadow: '4px 0 20px rgba(0, 0, 0, 0.2)',
          overflowY: 'auto',
          border: '3px solid red'
        }}
      >
        <div className="sidebar-header">
          <h3>Student Portal</h3>
          <button className="close-sidebar" onClick={toggleSidebar}>
            ×
          </button>
        </div>
        <nav className="sidebar-nav">
          <button className="sidebar-nav-item">
            <img 
              src={process.env.PUBLIC_URL + "/icons8-location-100.png"} 
              alt="Station Locations"
              className="sidebar-nav-icon"
            />
            <span>Station Locations on Google Maps</span>
          </button>
          <button className="sidebar-nav-item">
            <img 
              src={process.env.PUBLIC_URL + "/icons8-notebook-100.png"} 
              alt="Military Education"
              className="sidebar-nav-icon"
            />
            <span>Military Education Times</span>
          </button>
          <button className="sidebar-nav-item">
            <img 
              src={process.env.PUBLIC_URL + "/icons8-rocket-96.png"} 
              alt="Summer Course"
              className="sidebar-nav-icon"
            />
            <span>Summer Course Bus Times</span>
          </button>
          <button className="sidebar-nav-item logout">
            <img 
              src={process.env.PUBLIC_URL + "/icons8-credit-card-100.png"} 
              alt="Logout"
              className="sidebar-nav-icon"
            />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Overlay */}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <div className="top-bar">
          <input type="search" placeholder="Search" className="search-input" />
          <div className="user-info">
            <div className="user-details">
              <span className="user-name">John Doe</span>
              <span className="user-year">3rd year</span>
            </div>
            <img
              src={process.env.PUBLIC_URL + "/profile.png.png"}
              alt="Profile"
              className="profile-pic"
            />
            <button className="notification-button">
              <img
                src={process.env.PUBLIC_URL + "/icons8-notification-48.png"}
                alt="Notifications"
                className="notification-icon"
              />
            </button>
          </div>
        </div>

        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div className="welcome-text">
            <p className="date-text">September 4, 2023</p>
            <h2 className="welcome-title">Welcome back, John!</h2>
            <p>Always stay updated in your student portal</p>
          </div>
          
          <div className="sponsor-section">
            <img
              src={process.env.PUBLIC_URL + "/uni-bus-logo.png.jpg"}
              alt="Uni Bus"
              className="uni-bus-logo"
            />
            <p className="sponsor-text">sponsored by : Uni Bus</p>
          </div>
        </section>

        {/* Finance Section */}
        <section className="finance-section">
          <h3>Category</h3>
          <div className="finance-cards">
            <div className="finance-card" onClick={() => handleNavigation('/registration')}>
              <img
                src={process.env.PUBLIC_URL + "/icons8-notebook-100.png"}
                alt="Registration"
                className="finance-icon"
              />
              <span>Registration</span>
            </div>
            <div className="finance-card" onClick={() => handleNavigation('/subscription')}>
              <img
                src={process.env.PUBLIC_URL + "/icons8-rocket-96.png"}
                alt="Your subscription plan"
                className="finance-icon"
              />
              <span>Your subscription plan</span>
            </div>
            <div className="finance-card" onClick={() => handleNavigation('/transportation')}>
              <img
                src={process.env.PUBLIC_URL + "/icons8-location-100.png"}
                alt="Dates and locations Transportation"
                className="finance-icon"
              />
              <span>Dates and locations Transportation</span>
            </div>
            <div className="finance-card" onClick={() => handleNavigation('/support')}>
              <img
                src={process.env.PUBLIC_URL + "/icons8-headphones-100.png"}
                alt="Help Center"
                className="finance-icon"
              />
              <span>Help Center</span>
            </div>
          </div>
        </section>



        {/* Daily Notice */}
        <section className="daily-notice">
          <div className="notice-header">
            <h4>Daily notice</h4>
            <button className="see-all-link">See all</button>
          </div>
          <div className="notice-content">
            <div className="notice-item">
              <p className="notice-title">Prelim payment due</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <button className="notice-link">See more</button>
            </div>
            <div className="notice-item">
              <p className="notice-title">Exam schedule</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                vulputate libero et velit interdum, ac aliquet odio mattis.
              </p>
              <button className="notice-link">See more</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default NewStudentPortal;