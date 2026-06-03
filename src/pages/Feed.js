import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { posts, users } from '../data/mockData';
import PostCard from '../components/PostCard';
import { Link } from 'react-router-dom';
import { FiImage, FiVideo, FiFileText } from 'react-icons/fi';
import './Feed.css';

const Feed = () => {
  const { currentUser } = useAuth();
  const [newPost, setNewPost] = useState('');

  const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const suggestedCreators = users.filter(u => u.role === 'creator' && u.id !== currentUser?.id).slice(0, 3);

  const handlePost = () => {
    if (newPost.trim()) {
      alert('Post created! (Demo)');
      setNewPost('');
    }
  };

  return (
    <div className="feed-page">
      <div className="feed-main">
        {currentUser?.role === 'creator' && (
          <div className="create-post">
            <div className="create-post-top">
              <img src={currentUser.avatar} alt="" className="create-avatar" />
              <textarea
                placeholder="What's on your mind?"
                value={newPost}
                onChange={e => setNewPost(e.target.value)}
                rows={3}
              />
            </div>
            <div className="create-post-actions">
              <div className="create-post-media">
                <button className="media-btn"><FiImage /> Photo</button>
                <button className="media-btn"><FiVideo /> Video</button>
                <button className="media-btn"><FiFileText /> Poll</button>
              </div>
              <button className="post-btn" onClick={handlePost} disabled={!newPost.trim()}>Post</button>
            </div>
          </div>
        )}

        {sortedPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="feed-sidebar">
        <div className="sidebar-card">
          <h3>Suggested Creators</h3>
          {suggestedCreators.map(creator => (
            <Link to={`/profile/${creator.username}`} key={creator.id} className="suggested-creator">
              <img src={creator.avatar} alt="" />
              <div>
                <strong>{creator.displayName}</strong>
                <span>{creator.subscribers.toLocaleString()} subscribers</span>
              </div>
            </Link>
          ))}
          <Link to="/explore" className="see-all-link">See All Creators</Link>
        </div>

        <div className="sidebar-card trending">
          <h3>Trending</h3>
          <div className="trending-tags">
            <span>#ArtChallenge</span>
            <span>#FitnessGoals</span>
            <span>#RecipeOfTheDay</span>
            <span>#MusicMonday</span>
            <span>#PhotoWalk</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feed;
