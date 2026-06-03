import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { payoutHistory, earningsData } from '../data/mockData';
import { FiDollarSign, FiTrendingUp, FiClock, FiCheckCircle, FiDownload } from 'react-icons/fi';
import './Earnings.css';

const Earnings = () => {
  const { currentUser } = useAuth();
  const [payoutMethod, setPayoutMethod] = useState('bank');
  const [showPayoutModal, setShowPayoutModal] = useState(false);

  if (!currentUser || currentUser.role !== 'creator') {
    return <div className="earnings-page"><div className="not-creator">Earnings are only available for creators</div></div>;
  }

  const maxEarning = Math.max(...earningsData.map(d => d.subscriptions + d.tips));

  return (
    <div className="earnings-page">
      <div className="earnings-container">
        <h1>Earnings Dashboard</h1>

        <div className="earnings-stats">
          <div className="earning-stat-card">
            <div className="stat-icon" style={{ background: '#e8f5e9', color: '#2ecc71' }}><FiDollarSign /></div>
            <div>
              <span className="stat-label">Total Earnings</span>
              <strong className="stat-value">${currentUser.totalEarnings.toLocaleString()}</strong>
            </div>
          </div>
          <div className="earning-stat-card">
            <div className="stat-icon" style={{ background: '#e3f2fd', color: '#3498db' }}><FiTrendingUp /></div>
            <div>
              <span className="stat-label">This Month</span>
              <strong className="stat-value">${currentUser.monthlyEarnings.toLocaleString()}</strong>
            </div>
          </div>
          <div className="earning-stat-card">
            <div className="stat-icon" style={{ background: '#fff3e0', color: '#f39c12' }}><FiClock /></div>
            <div>
              <span className="stat-label">Pending Payout</span>
              <strong className="stat-value">${currentUser.pendingPayout.toLocaleString()}</strong>
            </div>
          </div>
          <div className="earning-stat-card">
            <div className="stat-icon" style={{ background: '#f3e5f5', color: '#9b59b6' }}><FiCheckCircle /></div>
            <div>
              <span className="stat-label">Subscribers</span>
              <strong className="stat-value">{currentUser.subscribers.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        <div className="earnings-chart-section">
          <div className="chart-header">
            <h2>Monthly Earnings</h2>
            <button className="export-btn"><FiDownload /> Export</button>
          </div>
          <div className="bar-chart">
            {earningsData.map((d, i) => (
              <div key={i} className="bar-group">
                <div className="bar-container">
                  <div className="bar tips" style={{ height: `${(d.tips / maxEarning) * 180}px` }} title={`Tips: $${d.tips}`} />
                  <div className="bar subs" style={{ height: `${(d.subscriptions / maxEarning) * 180}px` }} title={`Subscriptions: $${d.subscriptions}`} />
                </div>
                <span className="bar-label">{d.month}</span>
                <span className="bar-value">${(d.subscriptions + d.tips).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span><span className="legend-dot subs" /> Subscriptions</span>
            <span><span className="legend-dot tips" /> Tips</span>
          </div>
        </div>

        <div className="payout-section">
          <div className="payout-header">
            <h2>Payout History</h2>
            <button className="request-payout-btn" onClick={() => setShowPayoutModal(true)}>
              Request Payout
            </button>
          </div>

          <div className="payout-table">
            <div className="payout-row header">
              <span>Date</span>
              <span>Amount</span>
              <span>Method</span>
              <span>Status</span>
            </div>
            {payoutHistory.map(p => (
              <div key={p.id} className="payout-row">
                <span>{p.requestedDate}</span>
                <span className="payout-amount">${p.amount.toLocaleString()}</span>
                <span>{p.method}</span>
                <span className={`payout-status ${p.status}`}>
                  {p.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {showPayoutModal && (
          <div className="modal-overlay" onClick={() => setShowPayoutModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h2>Request Payout</h2>
              <p className="modal-balance">Available balance: <strong>${currentUser.pendingPayout.toLocaleString()}</strong></p>
              <div className="form-group">
                <label>Payout Method</label>
                <select value={payoutMethod} onChange={e => setPayoutMethod(e.target.value)}>
                  <option value="bank">Bank Transfer</option>
                  <option value="paypal">PayPal</option>
                  <option value="stripe">Stripe</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount</label>
                <input type="number" defaultValue={currentUser.pendingPayout} max={currentUser.pendingPayout} />
              </div>
              <div className="modal-actions">
                <button className="save-btn" onClick={() => { setShowPayoutModal(false); alert('Payout requested! (Demo)'); }}>
                  Request Payout
                </button>
                <button className="cancel-btn" onClick={() => setShowPayoutModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Earnings;
