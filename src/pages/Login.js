import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  const demoLogin = (email) => {
    const result = login(email, 'demo123');
    if (result.success) navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <span className="auth-brand-icon">★</span>
          <h1>CreatorHub</h1>
          <p>Connect with your favorite creators</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required />
          </div>
          <button type="submit" className="auth-btn">Log In</button>
        </form>

        <div className="auth-divider"><span>or try demo accounts</span></div>

        <div className="demo-accounts">
          <button onClick={() => demoLogin('sophia@example.com')} className="demo-btn creator">
            <img src="https://i.pravatar.cc/150?img=1" alt="" />
            <div>
              <strong>Sophia Rose</strong>
              <span>Creator - Art & Design</span>
            </div>
          </button>
          <button onClick={() => demoLogin('emily@example.com')} className="demo-btn creator">
            <img src="https://i.pravatar.cc/150?img=5" alt="" />
            <div>
              <strong>Emily Chen</strong>
              <span>Creator - Food & Cooking</span>
            </div>
          </button>
          <button onClick={() => demoLogin('jordan@example.com')} className="demo-btn fan">
            <img src="https://i.pravatar.cc/150?img=11" alt="" />
            <div>
              <strong>Jordan Taylor</strong>
              <span>Fan Account</span>
            </div>
          </button>
          <button onClick={() => { loginAsAdmin(); navigate('/admin'); }} className="demo-btn admin">
            <img src="https://i.pravatar.cc/150?img=60" alt="" />
            <div>
              <strong>Admin</strong>
              <span>Admin Dashboard</span>
            </div>
          </button>
        </div>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
