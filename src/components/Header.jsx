import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header({ isLoggedIn, onLogout, user }) {
  const navigate = useNavigate();

  return (
    <header className="custom-header">
      <div className="logo" style={{ fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/')}>
        🎓 Placement Cell
      </div>
      <nav style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button onClick={() => navigate('/')}>Dashboard</button>
        {!isLoggedIn ? (
          <>
            <button onClick={() => navigate('/login')}>Login</button>
            <button onClick={() => navigate('/register')} style={{ background: '#4f46e5', color: 'white', padding: '8px 12px' }}>Register</button>
          </>
        ) : (
          <>
            <span>Welcome, <b>{user?.fullName}</b></span>
            <button onClick={onLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;