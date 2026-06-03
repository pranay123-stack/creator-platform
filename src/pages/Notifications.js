import React, { useState } from 'react';
import { notifications, users } from '../data/mockData';
import { FiHeart, FiMessageCircle, FiUserPlus, FiDollarSign, FiAward, FiCheck } from 'react-icons/fi';
import './Notifications.css';

const iconMap = {
  like: <FiHeart />,
  comment: <FiMessageCircle />,
  subscribe: <FiUserPlus />,
  tip: <FiDollarSign />,
  payout: <FiDollarSign />,
  milestone: <FiAward />,
};

const colorMap = {
  like: '#ff4757',
  comment: '#3498db',
  subscribe: '#6c5ce7',
  tip: '#2ecc71',
  payout: '#2ecc71',
  milestone: '#f39c12',
};

const Notifications = () => {
  const [notifs, setNotifs] = useState(notifications);

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  const user = (id) => users.find(u => u.id === id);

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        <div className="notifications-header">
          <h1>Notifications</h1>
          <button className="mark-read-btn" onClick={markAllRead}>
            <FiCheck /> Mark all read
          </button>
        </div>

        <div className="notifications-list">
          {notifs.map(notif => (
            <div key={notif.id} className={`notification-item ${!notif.read ? 'unread' : ''}`}>
              <div className="notif-icon" style={{ background: `${colorMap[notif.type]}20`, color: colorMap[notif.type] }}>
                {iconMap[notif.type]}
              </div>
              <div className="notif-content">
                {notif.userId && (
                  <img src={user(notif.userId)?.avatar} alt="" className="notif-avatar" />
                )}
                <div>
                  <p className="notif-message">{notif.message}</p>
                  <span className="notif-time">{notif.time}</span>
                </div>
              </div>
              {!notif.read && <span className="unread-dot" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
