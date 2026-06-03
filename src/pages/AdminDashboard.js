import React from 'react';
import { adminStats, earningsData } from '../data/mockData';
import { FiUsers, FiDollarSign, FiTrendingUp, FiAlertTriangle, FiUserPlus, FiActivity } from 'react-icons/fi';
import './Admin.css';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: adminStats.totalUsers.toLocaleString(), icon: <FiUsers />, color: '#6c5ce7', bg: '#f0eeff' },
    { label: 'Total Creators', value: adminStats.totalCreators.toLocaleString(), icon: <FiUserPlus />, color: '#3498db', bg: '#e3f2fd' },
    { label: 'Total Revenue', value: `$${(adminStats.totalRevenue / 1000).toFixed(0)}K`, icon: <FiDollarSign />, color: '#2ecc71', bg: '#e8f5e9' },
    { label: 'Monthly Revenue', value: `$${adminStats.monthlyRevenue.toLocaleString()}`, icon: <FiTrendingUp />, color: '#f39c12', bg: '#fff3e0' },
    { label: 'Active Subscriptions', value: adminStats.activeSubscriptions.toLocaleString(), icon: <FiActivity />, color: '#9b59b6', bg: '#f3e5f5' },
    { label: 'Reported Content', value: adminStats.reportedContent, icon: <FiAlertTriangle />, color: '#ff4757', bg: '#fff0f0' },
  ];

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="admin-stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="admin-stat-card">
            <div className="admin-stat-icon" style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <span className="admin-stat-label">{stat.label}</span>
              <strong className="admin-stat-value">{stat.value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Revenue Overview</h2>
          <div className="admin-chart">
            {earningsData.map((d, i) => (
              <div key={i} className="admin-bar-group">
                <div className="admin-bar" style={{ height: `${((d.subscriptions + d.tips) / 4500) * 160}px` }}>
                  <span className="admin-bar-val">${(d.subscriptions + d.tips).toLocaleString()}</span>
                </div>
                <span className="admin-bar-label">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <h2>Quick Stats</h2>
          <div className="quick-stats">
            <div className="quick-stat">
              <span>New Users Today</span>
              <strong className="green">+{adminStats.newUsersToday}</strong>
            </div>
            <div className="quick-stat">
              <span>New Creators Today</span>
              <strong className="blue">+{adminStats.newCreatorsToday}</strong>
            </div>
            <div className="quick-stat">
              <span>Platform Fee</span>
              <strong>{adminStats.platformFee}%</strong>
            </div>
            <div className="quick-stat">
              <span>Pending Payouts</span>
              <strong className="orange">${adminStats.pendingPayouts.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
