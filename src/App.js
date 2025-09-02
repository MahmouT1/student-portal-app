import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentRegistration from './components/StudentRegistration';
import SupportCenter from './components/SupportCenter';
import NewStudentPortal from './components/NewStudentPortal';
import Subscription from './components/Subscription';
import TransportationTimes from './components/TransportationTimes';
import Login from './components/Login';
import SignUp from './components/SignUp';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import StudentAttendance from './components/admin/StudentAttendance';
import Reports from './components/admin/Reports';
import SubscriptionManagement from './components/admin/SubscriptionManagement';
import SupervisorDashboard from './components/admin/SupervisorDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <div className="logo">SP</div>
          <div className="site-title">Student Portal</div>
          {/* Navigation bar removed as per user request */}
          {/* <nav className="nav-menu">
            <Link to="/">Home</Link>
            <Link to="/registration">Registration</Link>
            <Link to="/new-portal">New Portal</Link>
            <Link to="/support">Support</Link>
            <Link to="/subscription">Subscription</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/about">About</Link>
          </nav> */}
          <div className="user-profile">
            <span className="user-icon" /> Student
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<NewStudentPortal />} />
            <Route path="/registration" element={<StudentRegistration />} />
            <Route path="/new-student" element={<StudentRegistration />} />
            <Route path="/new-portal" element={<NewStudentPortal />} />
            <Route path="/support" element={<SupportCenter />} />
            <Route path="/subscription" element={<Subscription />} />
            <Route path="/transportation" element={<TransportationTimes />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/about" element={<div>About Page (to be implemented)</div>} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="attendance" element={<StudentAttendance />} />
              <Route path="reports" element={<Reports />} />
              <Route path="subscription-management" element={<SubscriptionManagement />} />
              <Route path="supervisor-dashboard" element={<SupervisorDashboard />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
