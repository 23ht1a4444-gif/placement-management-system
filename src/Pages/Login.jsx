import React, { useState } from 'react';
import Spinner from '../components/Spinner';

function Login({ usersList, setIsLoggedIn, setLoggedInUser, navigateTo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    // Trigger Loading State for 2-3 seconds (Module 3)
    setIsLoading(true);

    setTimeout(() => {
      // Find user in registered list
      const matchedUser = usersList.find(user => user.email === email && user.password === password);

      setIsLoading(false);

      if (matchedUser) {
        setIsLoggedIn(true);
        setLoggedInUser(matchedUser);
        navigateTo('home'); // Send to dashboard
      } else {
        setErrorMsg("❌ Invalid Credentials! Check your Email and Password.");
      }
    }, 2500); 
  };

  return (
    <div className="auth-card small-card">
      <h2>Login</h2>
      {errorMsg && <div className="alert-error">{errorMsg}</div>}

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email Address</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            disabled={isLoading}
          />
        </div>

        <div className="form-group password-wrapper">
          <label>Password</label>
          <div className="input-with-icon">
            <input 
              type={showPassword ? 'text' : 'password'} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              disabled={isLoading}
            />
            {/* Show/Hide password toggle button */}
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁️' : '🔒'}
            </button>
          </div>
        </div>

        <div className="forgot-link">
          <a href="#" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? <Spinner /> : "Login"}
        </button>

        <p className="redirect-text">
          Don't have an account? <span onClick={() => navigateTo('register')}>Register Here</span>
        </p>
      </form>
    </div>
  );
}

export default Login;