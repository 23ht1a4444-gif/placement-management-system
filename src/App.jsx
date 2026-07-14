import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import JobDetails from './pages/JobDetails'; // 🆕 Module 2: Detail Page
import NotFound from './pages/NotFound'; // 🆕 Module 9: 404 Page

function App() {
  // Module 8: Local Storage for User Persistence and Students Database
  const [usersList, setUsersList] = useState(() => {
    const saved = localStorage.getItem('usersList');
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('isLoggedIn');
    return saved === 'true';
  });

  const [loggedInUser, setLoggedInUser] = useState(() => {
    const saved = localStorage.getItem('loggedInUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Sync state changes with localStorage (Module 8)
  useEffect(() => {
    localStorage.setItem('usersList', JSON.stringify(usersList));
  }, [usersList]);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
    if (loggedInUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    } else {
      localStorage.removeItem('loggedInUser');
    }
  }, [isLoggedIn, loggedInUser]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser(null);
  };

  return (
    <div className="app-container">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} user={loggedInUser} />
      <div className="main-layout">
        <Sidebar />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<Home usersList={usersList} />} />
            <Route path="/register" element={<Register setUsersList={setUsersList} usersList={usersList} />} />
            <Route path="/login" element={<Login usersList={usersList} setIsLoggedIn={setIsLoggedIn} setLoggedInUser={setLoggedInUser} />} />
            
            {/* Module 1: Dynamic Route with ID parameters */}
            <Route path="/job/:id" element={<JobDetails />} />
            
            {/* Module 9: Wildcard Route 404 & Redirect Setup */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;