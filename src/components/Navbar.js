import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiSearch, FiBell, FiMessageSquare, FiUser, FiLogOut, FiMenu, FiX, FiDollarSign, FiGrid } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) return null;

  const isAdmin = currentUser.role === 'admin';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">★</span>
          <span className="brand-text">CreatorHub</span>
        </Link>

        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          {isAdmin ? (
            <>
              <Link to="/admin" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiGrid /> <span>Dashboard</span>
              </Link>
              <Link to="/admin/users" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiUser /> <span>Users</span>
              </Link>
              <Link to="/admin/payouts" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiDollarSign /> <span>Payouts</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiHome /> <span>Feed</span>
              </Link>
              <Link to="/explore" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiSearch /> <span>Explore</span>
              </Link>
              <Link to="/notifications" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiBell /> <span>Notifications</span>
                <span className="badge">3</span>
              </Link>
              <Link to="/messages" className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiMessageSquare /> <span>Messages</span>
              </Link>
              {currentUser.role === 'creator' && (
                <Link to="/earnings" className="nav-link" onClick={() => setMobileOpen(false)}>
                  <FiDollarSign /> <span>Earnings</span>
                </Link>
              )}
              <Link to={`/profile/${currentUser.username}`} className="nav-link" onClick={() => setMobileOpen(false)}>
                <FiUser /> <span>Profile</span>
              </Link>
            </>
          )}
          <button className="nav-link logout-btn" onClick={handleLogout}>
            <FiLogOut /> <span>Logout</span>
          </button>
        </div>

        <div className="navbar-user" onClick={() => navigate(`/profile/${currentUser.username}`)}>
          <img src={currentUser.avatar} alt="" className="nav-avatar" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
