import React, { useState } from 'react';
import './StudentAttendance.css';

const initialRecords = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@university.edu',
    idNumber: 'ST2024001',
    college: 'Engineering',
    academicYear: '2023-2024',
    daysRegistered: 145,
    remainingDays: 35,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@university.edu',
    idNumber: 'ST2024002',
    college: 'Medicine',
    academicYear: '2023-2024',
    daysRegistered: 162,
    remainingDays: 18,
    status: 'Low Days',
  },
  {
    id: 3,
    name: 'Mohammed Ali',
    email: 'mohammed.ali@university.edu',
    idNumber: 'ST2024003',
    college: 'Business',
    academicYear: '2024-2025',
    daysRegistered: 89,
    remainingDays: 91,
    status: 'Active',
  },
  {
    id: 4,
    name: 'Lisa Chen',
    email: 'lisa.chen@university.edu',
    idNumber: 'ST2024004',
    college: 'Arts',
    academicYear: '2023-2024',
    daysRegistered: 175,
    remainingDays: 5,
    status: 'Critical',
  },
  {
    id: 5,
    name: 'Omar Khalil',
    email: 'omar.khalil@university.edu',
    idNumber: 'ST2024005',
    college: 'Engineering',
    academicYear: '2024-2025',
    daysRegistered: 67,
    remainingDays: 113,
    status: 'Active',
  },
  {
    id: 6,
    name: 'Fatima Mohamed',
    email: 'fatima.mohamed@university.edu',
    idNumber: 'ST2024006',
    college: 'Medicine',
    academicYear: '2023-2024',
    daysRegistered: 158,
    remainingDays: 22,
    status: 'Low Days',
  },
  {
    id: 7,
    name: 'Khalid Ahmed',
    email: 'khalid.ahmed@university.edu',
    idNumber: 'ST2024007',
    college: 'Business',
    academicYear: '2024-2025',
    daysRegistered: 45,
    remainingDays: 135,
    status: 'Active',
  },
  {
    id: 8,
    name: 'Nour Ibrahim',
    email: 'nour.ibrahim@university.edu',
    idNumber: 'ST2024008',
    college: 'Arts',
    academicYear: '2023-2024',
    daysRegistered: 169,
    remainingDays: 11,
    status: 'Low Days',
  },
];

const StudentAttendance = () => {
  const [records] = useState(initialRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('All Years');
  const [filterCollege, setFilterCollege] = useState('All Colleges');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleYearChange = (e) => {
    setFilterYear(e.target.value);
  };

  const handleCollegeChange = (e) => {
    setFilterCollege(e.target.value);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.idNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesYear = filterYear === 'All Years' || record.academicYear === filterYear;
    const matchesCollege = filterCollege === 'All Colleges' || record.college === filterCollege;

    return matchesSearch && matchesYear && matchesCollege;
  });

  const sortedRecords = [...filteredRecords].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Low Days': return '#f59e0b';
      case 'Critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active': return '✅';
      case 'Low Days': return '⚠️';
      case 'Critical': return '🚨';
      default: return '❓';
    }
  };

  return (
    <div className="student-attendance">
      {/* Simple Header */}
      <div className="attendance-header">
        <h1>Student Attendance</h1>
        <div className="header-actions">
          <button className="btn-export">📊 Export</button>
          <button className="btn-add">➕ Add Student</button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-row">
        <div className="stat-item">
          <span className="stat-number">{filteredRecords.length}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{filteredRecords.filter(r => r.status === 'Active').length}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{filteredRecords.filter(r => r.status === 'Low Days').length}</span>
          <span className="stat-label">Low Days</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{filteredRecords.filter(r => r.status === 'Critical').length}</span>
          <span className="stat-label">Critical</span>
        </div>
      </div>

      {/* Simple Filters */}
      <div className="filters-row">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
        <div className="filter-container">
          <select value={filterYear} onChange={handleYearChange} className="filter-select">
            <option>All Years</option>
            <option>2023-2024</option>
            <option>2024-2025</option>
          </select>
          <select value={filterCollege} onChange={handleCollegeChange} className="filter-select">
            <option>All Colleges</option>
            <option>Engineering</option>
            <option>Medicine</option>
            <option>Business</option>
            <option>Arts</option>
          </select>
        </div>
      </div>

      {/* Simple Table */}
      <div className="table-section">
        <div className="table-header">
          <h3>Attendance Records ({filteredRecords.length})</h3>
        </div>
        
        <div className="table-container">
          <table className="attendance-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className="sortable">
                  Student
                  {sortBy === 'name' && <span className="sort-arrow">{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                </th>
                <th onClick={() => handleSort('college')} className="sortable">
                  College
                  {sortBy === 'college' && <span className="sort-arrow">{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                </th>
                <th onClick={() => handleSort('daysRegistered')} className="sortable">
                  Days
                  {sortBy === 'daysRegistered' && <span className="sort-arrow">{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                </th>
                <th onClick={() => handleSort('remainingDays')} className="sortable">
                  Remaining
                  {sortBy === 'remainingDays' && <span className="sort-arrow">{sortOrder === 'asc' ? '↑' : '↓'}</span>}
                </th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedRecords.map((record) => (
                <tr key={record.id}>
                  <td className="student-cell">
                    <div className="student-info">
                      <div className="student-name">{record.name}</div>
                      <div className="student-details">
                        <span className="student-id">{record.idNumber}</span>
                        <span className="student-email">{record.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="college-cell">
                    <span className="college-tag">{record.college}</span>
                  </td>
                  <td className="days-cell">
                    <span className="days-number">{record.daysRegistered}</span>
                  </td>
                  <td className="remaining-cell">
                    <span 
                      className={`remaining-number ${record.remainingDays <= 10 ? 'critical' : record.remainingDays <= 20 ? 'warning' : 'normal'}`}
                    >
                      {record.remainingDays}
                    </span>
                  </td>
                  <td className="status-cell">
                    <span 
                      className="status-tag"
                      style={{ backgroundColor: getStatusColor(record.status) + '20', color: getStatusColor(record.status) }}
                    >
                      {getStatusIcon(record.status)} {record.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <div className="action-buttons">
                      <button className="action-btn view" title="View">👁️</button>
                      <button className="action-btn edit" title="Edit">✏️</button>
                      <button className="action-btn delete" title="Delete">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
