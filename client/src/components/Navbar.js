import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
           Expense Tracker
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/expenses" className="nav-link">
              Expenses
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/reports" className="nav-link">
              Reports
            </Link>
          </li>
          <li className="nav-item user-info">
            <span className="user-name">{user?.name || 'User'}</span>
          </li>
          <li className="nav-item">
            <button className="nav-link logout-btn" onClick={onLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
