import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: '72px', color: '#4f46e5', margin: '0' }}>404</h1>
      <h2>Oops! Page Not Found</h2>
      <p style={{ color: '#6b7280', margin: '10px 0 30px' }}>
        The path you are looking for doesn't exist in our Placement Directory.
      </p>
      <button 
        onClick={() => navigate('/')} 
        style={{ background: '#4f46e5', color: 'white', padding: '12px 25px', borderRadius: '6px', fontSize: '16px' }}
      >
        Go to Home Dashboard
      </button>
    </div>
  );
}

export default NotFound;