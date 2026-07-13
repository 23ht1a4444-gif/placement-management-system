import React from 'react';

function Sidebar({ navigateTo }) {
  return (
    <aside className="custom-sidebar">
      <div className="sidebar-menu">
        <div className="sidebar-item" onClick={() => navigateTo('home')}>
          🏠 Dashboard Home
        </div>
        <div className="sidebar-item" onClick={() => navigateTo('register')}>
          📝 Student Register
        </div>
        <div className="sidebar-item" onClick={() => navigateTo('login')}>
          🔑 Student Login
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;