import React from 'react';

function Header({ navigateTo, isLoggedIn, onLogout, user }) {
  return (
    <header className="custom-header">
      <div className="logo" onClick={() => navigateTo('home')}>
        🎓 JobPortal
      </div>
      <nav className="nav-links">
        <button onClick={() => navigateTo('home')}>Home</button>
        
        {/* Day-42: Logical && Operator formatting */}
        {!isLoggedIn && (
          <>
            <button onClick={() => navigateTo('login')}>Login</button>
            <button onClick={() => navigateTo('register')} className="btn-nav-primary">Register</button>
          </>
        )}

        {isLoggedIn && (
          <div className="user-profile-zone">
            <span className="welcome-user">Hi, {user?.fullName}</span>
            <button onClick={onLogout} className="btn-logout">Logout</button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
   