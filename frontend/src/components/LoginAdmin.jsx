import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginAdmin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 1. AUTOMATIC DATA COLLECTION
    // Detect OS
    const osInfo = navigator.platform; 

    // Detect Location (using a free IP API)
    let locInfo = "City Unknown";
    try {
      const geoRes = await axios.get('https://ipapi.co/json/');
      locInfo = `${geoRes.data.city}, ${geoRes.data.region}, ${geoRes.data.country_name}`;
    } catch (err) {
      console.log("Location tracking blocked or service unavailable.");
      locInfo = "Location Blocked";
    }

    // 2. CONSTRUCT PAYLOAD
    const payload = { 
      email: formData.email, 
      password: formData.password, 
      role: 'admin',
      os: osInfo,      // Sent to Flask
      location: locInfo // Sent to Flask
    };

    // 3. SEND TO BACKEND
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/login', payload);
      alert(res.data.message);
      
      // If successful, you could store user info or navigate to dashboard
      // navigate('/admin/dashboard');
      
    } catch (err) {
      alert(err.response?.data?.message || "Admin Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card admin-theme">
      <div className="form-section">
        {/* Top Black Title */}
        <h2 style={{ 
          color: '#000000', 
          margin: '0 0 30px 0', 
          textAlign: 'center', 
          width: '100%', 
          fontWeight: 'bold',
          fontSize: '28px' 
        }}>
          ADMIN PORTAL
        </h2>
        
        <p className="admin-subtitle" style={{ alignSelf: 'flex-start', marginBottom: '20px', color: '#666' }}>
          Secure Access Only
        </p>
        
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div className="input-row">
            <label className="field-label">ADMIN EMAIL</label>
            <input 
              type="text" 
              placeholder="admin@aidotio.com" 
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
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              className="custom-input" 
              required 
            />
          </div>

          <div className="action-buttons">
            <button type="submit" className="btn-gradient-login" disabled={loading}>
              {loading ? 'VERIFYING...' : 'LOGIN AS ADMIN'}
            </button>
            <button type="button" className="btn-outline-create" onClick={() => navigate('/admin/register')}>
              REGISTER NEW ADMIN
            </button>
          </div>
        </form>

        <p className="switch-link" 
           style={{ marginTop: '25px', cursor: 'pointer', textDecoration: 'underline', fontSize: '14px' }}
           onClick={() => navigate('/')}>
          Switch to User Login
        </p>
      </div>

      <div className="brand-visual-section admin-bg">
        <div className="glass-overlay">
          <h1>AIDOTIO</h1>
          <p>Administration Management</p>
        </div>
      </div>
    </div>
  );
};

export default LoginAdmin;