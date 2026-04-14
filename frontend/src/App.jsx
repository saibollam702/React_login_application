import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginUser from './components/LoginUser';
import LoginAdmin from './components/LoginAdmin';
import RegisterUser from './components/RegisterUser';
import RegisterAdmin from './components/RegisterAdmin';
import './App.css';

function App() {
  return (
    <Router>
      <div className="login-container">
        <Routes>
          {/* Default Page is User Login */}
          <Route path="/" element={<LoginUser />} />
          <Route path="/admin/login" element={<LoginAdmin />} />
          <Route path="/register" element={<RegisterUser />} />
          <Route path="/admin/register" element={<RegisterAdmin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;