import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', password: '' });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/register', { ...formData, role: 'user' });
      alert(res.data.message);
      navigate('/');
    } catch (err) { alert(err.response?.data?.message || "Error"); }
  };

  return (
    <div className="login-card">
      <div className="form-section">
        <h2 style={{ color: '#000000', margin: '0 0 40px 0', textAlign: 'center', width: '100%', fontWeight: 'bold' }}>
          User Registration
        </h2>
        <form onSubmit={handleRegister}>
          <div className="input-row"><label className="field-label">NAME</label>
            <input type="text" name="name" onChange={(e) => setFormData({...formData, name: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row"><label className="field-label">PHONE</label>
            <input type="text" name="phone" onChange={(e) => setFormData({...formData, phone: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row"><label className="field-label">EMAIL</label>
            <input type="email" name="email" onChange={(e) => setFormData({...formData, email: e.target.value})} className="custom-input" required />
          </div>
          <div className="input-row"><label className="field-label">PASSWORD</label>
            <input type="password" name="password" onChange={(e) => setFormData({...formData, password: e.target.value})} className="custom-input" required />
          </div>
          <button type="submit" className="btn-gradient-login">REGISTER USER</button>
          <button type="button" className="btn-outline-create" onClick={() => navigate('/')}>BACK TO LOGIN</button>
        </form>
      </div>
      <div className="brand-visual-section"><div className="glass-overlay"><h1>AIDOTIO</h1><p>User Registration</p></div></div>
    </div>
  );
};

export default RegisterUser;