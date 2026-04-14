import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterAdmin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/register', { 
        ...formData, 
        role: 'admin' 
      });
      alert(res.data.message);
      navigate('/admin/login');
    } catch (err) {
      alert(err.response?.data?.message || "Admin Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card admin-theme">
      <div className="form-section">
         <h2 style={{ color: '#000000', margin: '0 0 30px 0', textAlign: 'center', width: '100%', fontWeight: 'bold' }}>
  ADMIN REGISTRATION
</h2>
        <form onSubmit={handleRegister}>
          <div className="input-row">
            <label className="field-label">FULL NAME</label>
            <input type="text" onChange={(e) => setFormData({...formData, name: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row">
            <label className="field-label">SECURE PHONE</label>
            <input type="text" onChange={(e) => setFormData({...formData, phone: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row">
            <label className="field-label">OFFICIAL EMAIL</label>
            <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row">
            <label className="field-label">PASSWORD</label>
            <input type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} className="custom-input" required />
          </div>
          <div className="action-buttons">
            <button type="submit" className="btn-gradient-login" disabled={loading}>
              {loading ? 'CREATING...' : 'CREATE ADMIN'}
            </button>
            <button type="button" className="btn-outline-create" onClick={() => navigate('/admin/login')}>
              BACK TO ADMIN LOGIN
            </button>
          </div>
        </form>
      </div>
      <div className="brand-visual-section admin-bg">
        <div className="glass-overlay">
          <h1>AIDOTIO</h1>
          <p>System Administrator</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterAdmin;