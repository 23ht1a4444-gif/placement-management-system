import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [usersList, setUsersList] = useState([]); // Stores all registered students
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Function to handle custom navigation from Header/Sidebar
  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser(null);
    setCurrentPage('home');
  };

  return (
    <div className="app-container">
      <Header 
        navigateTo={navigateTo} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout} 
        user={loggedInUser}
      />
      <div className="main-layout">
        <Sidebar navigateTo={navigateTo} />
        <main className="content-area">
          {/* Day-42 Conditional Rendering using Ternary/Logical && */}
          {currentPage === 'home' && (
            <Home usersList={usersList} isLoggedIn={isLoggedIn} />
          )}
          
          {currentPage === 'register' && (
            <Register 
              setUsersList={setUsersList} 
              usersList={usersList} 
              navigateTo={navigateTo} 
            />
          )}
          
          {currentPage === 'login' && (
            <Login 
              usersList={usersList} 
              setIsLoggedIn={setIsLoggedIn} 
              setLoggedInUser={setLoggedInUser}
              navigateTo={navigateTo} 
            />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;