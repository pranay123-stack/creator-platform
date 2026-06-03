import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Signup = () => {
  const [form, setForm] = useState({ displayName: '', username: '', email: '', password: '', role: 'fan' });
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    const result = signup(form);
    if (result.success) navigate('/');
    else setError(result.error);
  };

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <span className="auth-brand-icon">★</span>
          <h1>Join CreatorHub</h1>
          <p>Start creating or supporting today</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          <div className="form-group">
            <label>Display Name</label>
            <input value={form.displayName} onChange={e => update('displayName', e.target.value)} placeholder="Your display name" required />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input value={form.username} onChange={e => update('username', e.target.value)} placeholder="Choose a username" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="Your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min 6 characters" required />
          </div>
          <div className="form-group">
            <label>I want to</label>
            <div className="role-selector">
              <button type="button" className={`role-btn ${form.role === 'fan' ? 'active' : ''}`} onClick={() => update('role', 'fan')}>
                Support Creators
              </button>
              <button type="button" className={`role-btn ${form.role === 'creator' ? 'active' : ''}`} onClick={() => update('role', 'creator')}>
                Be a Creator
              </button>
            </div>
          </div>
          <button type="submit" className="auth-btn">Create Account</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
