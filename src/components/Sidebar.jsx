import React from 'react';
import { useNavigate } from 'react-router-dom';

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="custom-sidebar">
      <div className="sidebar-item" onClick={() => navigate('/')}>🏠 Dashboard Home</div>
      <div className="sidebar-item" onClick={() => navigate('/register')}>📝 Register Student</div>
      <div className="sidebar-item" onClick={() => navigate('/login')}>🔑 Login Portal</div>
    </aside>
  );
}

export default Sidebar;