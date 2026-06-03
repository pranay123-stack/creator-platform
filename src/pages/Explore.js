import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { users, categories } from '../data/mockData';
import { FiSearch } from 'react-icons/fi';
import './Explore.css';

const Explore = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const creators = users.filter(u => u.role === 'creator');

  const filtered = creators.filter(c => {
    const matchSearch = c.displayName.toLowerCase().includes(search.toLowerCase()) ||
      c.username.toLowerCase().includes(search.toLowerCase()) ||
      c.bio.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1>Explore Creators</h1>
        <p>Discover amazing content creators to follow and support</p>
        <div className="search-bar">
          <FiSearch />
          <input
            type="text"
            placeholder="Search creators..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="creators-grid">
        {filtered.map(creator => (
          <Link to={`/profile/${creator.username}`} key={creator.id} className="creator-card">
            <div className="creator-cover" style={{ backgroundImage: `url(${creator.cover})` }}>
              <img src={creator.avatar} alt="" className="creator-card-avatar" />
            </div>
            <div className="creator-card-info">
              <h3>
                {creator.displayName}
                {creator.isVerified && <span className="verified-badge">✓</span>}
              </h3>
              <p className="creator-card-bio">{creator.bio}</p>
              <div className="creator-card-stats">
                <span><strong>{creator.subscribers.toLocaleString()}</strong> subscribers</span>
                <span><strong>{creator.stats.posts}</strong> posts</span>
              </div>
              <div className="creator-card-price">
                ${creator.subscriptionPrice}/month
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="no-results">
          <p>No creators found matching "{search}"</p>
        </div>
      )}
    </div>
  );
};

export default Explore;
