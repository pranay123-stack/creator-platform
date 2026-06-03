import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { users } from '../data/mockData';
import { FiHeart, FiMessageCircle, FiDollarSign, FiLock, FiShare2 } from 'react-icons/fi';
import './PostCard.css';

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showTip, setShowTip] = useState(false);

  const author = users.find(u => u.id === post.userId);

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <Link to={`/profile/${author.username}`} className="post-author">
          <img src={author.avatar} alt="" className="post-avatar" />
          <div>
            <span className="post-name">
              {author.displayName}
              {author.isVerified && <span className="verified-badge">✓</span>}
            </span>
            <span className="post-time">{timeAgo(post.createdAt)}</span>
          </div>
        </Link>
        {post.isExclusive && (
          <span className="exclusive-badge"><FiLock /> Exclusive</span>
        )}
      </div>

      <p className="post-content">{post.content}</p>

      {post.media && (
        <div className="post-media">
          {post.isExclusive ? (
            <div className="locked-content">
              <div className="locked-overlay">
                <FiLock size={32} />
                <p>Subscribe to unlock</p>
                <button className="unlock-btn">Subscribe for ${author.subscriptionPrice}/mo</button>
              </div>
              <img src={post.media} alt="" className="blurred-media" />
            </div>
          ) : (
            <img src={post.media} alt="" />
          )}
        </div>
      )}

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'liked' : ''}`} onClick={handleLike}>
          <FiHeart fill={liked ? '#ff4757' : 'none'} /> {likeCount}
        </button>
        <button className="action-btn">
          <FiMessageCircle /> {post.comments}
        </button>
        <button className="action-btn tip-btn" onClick={() => setShowTip(!showTip)}>
          <FiDollarSign /> Tip
        </button>
        <button className="action-btn">
          <FiShare2 />
        </button>
      </div>

      {showTip && (
        <div className="tip-section">
          <div className="tip-amounts">
            {[5, 10, 25, 50].map(amount => (
              <button key={amount} className="tip-amount-btn" onClick={() => { setShowTip(false); alert(`Sent $${amount} tip! (Demo)`); }}>
                ${amount}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
