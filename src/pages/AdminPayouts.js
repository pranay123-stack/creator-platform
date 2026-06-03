import React, { useState } from 'react';
import { adminPayouts, reportedContent } from '../data/mockData';
import { FiCheckCircle, FiXCircle, FiClock, FiAlertTriangle } from 'react-icons/fi';
import './Admin.css';

const AdminPayouts = () => {
  const [payouts, setPayouts] = useState(adminPayouts);
  const [activeTab, setActiveTab] = useState('payouts');

  const approvePayout = (id) => {
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, status: 'approved' } : p));
  };

  const rejectPayout = (id) => {
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, status: 'rejected' } : p));
  };

  return (
    <div className="admin-page">
      <h1>Payouts & Reports</h1>

      <div className="admin-tabs">
        <button className={`admin-tab ${activeTab === 'payouts' ? 'active' : ''}`} onClick={() => setActiveTab('payouts')}>
          Payout Requests
        </button>
        <button className={`admin-tab ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
          Reported Content
        </button>
      </div>

      {activeTab === 'payouts' && (
        <div className="admin-table">
          <div className="table-row header">
            <span>Creator</span>
            <span>Amount</span>
            <span>Method</span>
            <span>Requested</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {payouts.map(p => (
            <div key={p.id} className="table-row">
              <span><strong>{p.creator}</strong></span>
              <span className="payout-amount">${p.amount.toLocaleString()}</span>
              <span>{p.method}</span>
              <span>{p.requestedDate}</span>
              <span>
                <span className={`status-badge ${p.status}`}>
                  {p.status === 'pending' && <><FiClock /> Pending</>}
                  {p.status === 'approved' && <><FiCheckCircle /> Approved</>}
                  {p.status === 'rejected' && <><FiXCircle /> Rejected</>}
                  {p.status === 'on_hold' && <><FiAlertTriangle /> On Hold</>}
                </span>
              </span>
              <span className="action-cell">
                {p.status === 'pending' && (
                  <>
                    <button className="approve-btn" onClick={() => approvePayout(p.id)}>Approve</button>
                    <button className="reject-btn" onClick={() => rejectPayout(p.id)}>Reject</button>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="admin-table">
          <div className="table-row header">
            <span>Reporter</span>
            <span>Creator</span>
            <span>Reason</span>
            <span>Date</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {reportedContent.map(r => (
            <div key={r.id} className="table-row">
              <span>{r.reporter}</span>
              <span><strong>{r.creator}</strong></span>
              <span>{r.reason}</span>
              <span>{r.date}</span>
              <span><span className={`status-badge ${r.status.replace('_', '-')}`}>{r.status.replace('_', ' ')}</span></span>
              <span className="action-cell">
                {r.status === 'under_review' && (
                  <>
                    <button className="approve-btn" onClick={() => alert('Content dismissed (Demo)')}>Dismiss</button>
                    <button className="reject-btn" onClick={() => alert('Content removed (Demo)')}>Remove</button>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPayouts;
