import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { users, posts } from '../data/mockData';
import PostCard from '../components/PostCard';
import { FiEdit2, FiLink, FiCalendar, FiUsers, FiHeart, FiDollarSign } from 'react-icons/fi';
import './Profile.css';

const Profile = () => {
  const { username } = useParams();
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  const user = users.find(u => u.username === username);
  if (!user) return <div className="profile-page"><div className="not-found">User not found</div></div>;

  const isOwn = currentUser?.id === user.id;
  const userPosts = posts.filter(p => p.userId === user.id);

  const handleEditSave = () => {
    setIsEditing(false);
    alert('Profile updated! (Demo)');
  };

  return (
    <div className="profile-page">
      <div className="profile-cover" style={{ backgroundImage: user.cover ? `url(${user.cover})` : undefined }}>
        <div className="profile-cover-overlay" />
      </div>

      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar-section">
            <img src={user.avatar} alt="" className="profile-avatar" />
            <div className="profile-info">
              <h1>
                {user.displayName}
                {user.isVerified && <span className="verified-badge">✓</span>}
              </h1>
              <span className="profile-username">@{user.username}</span>
              <p className="profile-bio">{user.bio}</p>
              <div className="profile-meta">
                <span><FiCalendar /> Joined {new Date(user.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                {Object.entries(user.socialLinks).length > 0 && (
                  <span><FiLink /> {Object.values(user.socialLinks)[0]}</span>
                )}
              </div>
            </div>
          </div>

          <div className="profile-actions">
            {isOwn ? (
              <button className="edit-profile-btn" onClick={() => { setIsEditing(!isEditing); setEditForm({ bio: user.bio, subscriptionPrice: user.subscriptionPrice }); }}>
                <FiEdit2 /> Edit Profile
              </button>
            ) : (
              <>
                <button className="subscribe-btn">
                  Subscribe ${user.subscriptionPrice}/mo
                </button>
                <button className="tip-profile-btn" onClick={() => alert('Tip sent! (Demo)')}>
                  <FiDollarSign /> Tip
                </button>
              </>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="edit-profile-form">
            <div className="form-group">
              <label>Bio</label>
              <textarea value={editForm.bio || ''} onChange={e => setEditForm(prev => ({ ...prev, bio: e.target.value }))} rows={3} />
            </div>
            {user.role === 'creator' && (
              <div className="form-group">
                <label>Subscription Price ($/month)</label>
                <input type="number" value={editForm.subscriptionPrice || ''} onChange={e => setEditForm(prev => ({ ...prev, subscriptionPrice: e.target.value }))} />
              </div>
            )}
            <div className="edit-form-actions">
              <button className="save-btn" onClick={handleEditSave}>Save Changes</button>
              <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </div>
        )}

        <div className="profile-stats-bar">
          <div className="stat-item">
            <strong>{user.stats.posts}</strong>
            <span>Posts</span>
          </div>
          <div className="stat-item">
            <strong>{user.subscribers.toLocaleString()}</strong>
            <span><FiUsers /> Subscribers</span>
          </div>
          <div className="stat-item">
            <strong>{user.stats.likes.toLocaleString()}</strong>
            <span><FiHeart /> Likes</span>
          </div>
        </div>

        <div className="profile-tabs">
          <button className={`tab ${activeTab === 'posts' ? 'active' : ''}`} onClick={() => setActiveTab('posts')}>Posts</button>
          <button className={`tab ${activeTab === 'media' ? 'active' : ''}`} onClick={() => setActiveTab('media')}>Media</button>
          <button className={`tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => setActiveTab('about')}>About</button>
        </div>

        <div className="profile-content">
          {activeTab === 'posts' && (
            <div className="profile-posts">
              {userPosts.length > 0 ? (
                userPosts.map(post => <PostCard key={post.id} post={post} />)
              ) : (
                <div className="empty-state">No posts yet</div>
              )}
            </div>
          )}
          {activeTab === 'media' && (
            <div className="media-grid">
              {userPosts.filter(p => p.media).map(post => (
                <div key={post.id} className="media-item">
                  <img src={post.media} alt="" />
                </div>
              ))}
            </div>
          )}
          {activeTab === 'about' && (
            <div className="about-section">
              <div className="about-card">
                <h3>About {user.displayName}</h3>
                <p>{user.bio}</p>
                <div className="about-details">
                  <div><strong>Joined:</strong> {user.joinedDate}</div>
                  <div><strong>Role:</strong> {user.role === 'creator' ? 'Content Creator' : 'Fan'}</div>
                  {user.subscriptionPrice > 0 && <div><strong>Subscription:</strong> ${user.subscriptionPrice}/month</div>}
                </div>
                {Object.keys(user.socialLinks).length > 0 && (
                  <>
                    <h4>Social Links</h4>
                    {Object.entries(user.socialLinks).map(([platform, handle]) => (
                      <div key={platform} className="social-link">
                        <strong>{platform}:</strong> {handle}
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
