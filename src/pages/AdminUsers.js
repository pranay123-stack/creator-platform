import React, { useState } from 'react';
import { adminUsers } from '../data/mockData';
import { FiSearch, FiMoreVertical, FiShield, FiAlertTriangle } from 'react-icons/fi';
import './Admin.css';

const AdminUsers = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [userList, setUserList] = useState(adminUsers);

  const filtered = userList.filter(u => {
    const matchSearch = u.displayName.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || u.role === filter || u.status === filter;
    return matchSearch && matchFilter;
  });

  const toggleStatus = (id) => {
    setUserList(prev => prev.map(u =>
      u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
    ));
  };

  return (
    <div className="admin-page">
      <h1>User Management</h1>

      <div className="admin-toolbar">
        <div className="admin-search">
          <FiSearch />
          <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="admin-filters">
          {['all', 'creator', 'fan', 'active', 'suspended', 'banned'].map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-table">
        <div className="table-row header">
          <span>User</span>
          <span>Role</span>
          <span>Status</span>
          <span>Earnings</span>
          <span>Subscribers</span>
          <span>Joined</span>
          <span>Actions</span>
        </div>
        {filtered.map(user => (
          <div key={user.id} className={`table-row ${user.flagged ? 'flagged' : ''}`}>
            <span className="user-cell">
              <strong>{user.displayName}</strong>
              <small>@{user.username}</small>
            </span>
            <span><span className={`role-badge ${user.role}`}>{user.role}</span></span>
            <span><span className={`status-badge ${user.status}`}>{user.status}</span></span>
            <span>${user.earnings.toLocaleString()}</span>
            <span>{user.subscribers.toLocaleString()}</span>
            <span>{user.joinedDate}</span>
            <span className="action-cell">
              <button className="action-icon-btn" title="Toggle status" onClick={() => toggleStatus(user.id)}>
                <FiShield />
              </button>
              {user.flagged && <FiAlertTriangle className="flag-icon" />}
              <button className="action-icon-btn"><FiMoreVertical /></button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
