import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 1. AUTOMATIC DATA COLLECTION
    // Get OS Information
    const osInfo = navigator.platform; 

    // Get Location Information (IP-based)
    let locInfo = "City Unknown";
    try {
      // Using ipapi for free geolocation
      const geoRes = await axios.get('https://ipapi.co/json/');
      locInfo = `${geoRes.data.city}, ${geoRes.data.region}`;
    } catch (err) {
      console.log("Location access denied or blocked by browser.");
      locInfo = "Location Blocked";
    }

    // 2. CONSTRUCT PAYLOAD
    const payload = {
      email: formData.email,
      password: formData.password,
      role: 'user',
      os: osInfo,      // Sent to Flask backend
      location: locInfo // Sent to Flask backend
    };

    // 3. SEND TO BACKEND
    try {
      const response = await axios.post('http://127.0.0.1:5000/api/login', payload);
      alert(response.data.message);
      
      // Optional: Store token or navigate to User Dashboard here
      // navigate('/dashboard');
      
    } catch (error) {
      alert(error.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">
      <div className="form-section">
        {/* Top Black Title with Inline Styling for Maximum Priority */}
        <h2 style={{ 
          color: '#000000', 
          margin: '0 0 40px 0', 
          textAlign: 'center', 
          width: '100%', 
          fontWeight: 'bold',
          fontSize: '28px' 
        }}>
          User Login
        </h2>
        
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div className="input-row">
            <label className="field-label">EMAIL</label>
            <input 
              type="text" 
              placeholder="user@email.com" 
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              className="custom-input" 
              required 
            />
          </div>

          <div className="input-row">
            <label className="field-label">PASSWORD</label>
            <input 
              type="password" 
              placeholder="********" 
              name="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              className="custom-input" 
              required 
            />
          </div>

          <div className="action-buttons">
            <button type="submit" className="btn-gradient-login" disabled={loading}>
              {loading ? 'WAIT...' : 'LOGIN'}
            </button>
            <button 
              type="button" 
              className="btn-outline-create" 
              onClick={() => navigate('/register')}
            >
              CREATE USER ACCOUNT
            </button>
          </div>
        </form>

        <p className="switch-link" 
           style={{ marginTop: '20px', cursor: 'pointer', textDecoration: 'underline', color: '#666' }}
           onClick={() => navigate('/admin/login')}>
          Are you an Admin? Login here
        </p>
      </div>

      <div className="brand-visual-section">
        <div className="glass-overlay">
          <h1>AIDOTIO</h1>
          <p>User Portal</p>
        </div>
      </div>
    </div>
  );
};

export default LoginUser;