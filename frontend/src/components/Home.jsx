import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    console.log('🏠 Home component mounted, checking for user data...');
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    console.log('📦 LocalStorage user data:', userData);
    if (userData) {
      const parsedUser = JSON.parse(userData);
      console.log('👤 Parsed user data:', parsedUser);
      setUser(parsedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="nav-brand">Inventory Management System</div>
        <div className="nav-links">
          {user ? (
            <>
              <span className="nav-welcome">Welcome, {user.username}!</span>
              <button onClick={handleLogout} className="nav-button logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-button">Login</Link>
              <Link to="/signup" className="nav-button">Sign Up</Link>
            </>
          )}
        </div>
      </nav>
      
      <main className="home-main">
        <div className="hero-section">
          {user ? (
            <>
              <h1>Welcome back, {user.username}!</h1>
              <p>You're successfully logged in to the Inventory Management System</p>
              <div className="user-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
              </div>
              <div className="hero-buttons">
                <button className="hero-button primary">Manage Inventory</button>
                <button className="hero-button secondary">View Reports</button>
              </div>
            </>
          ) : (
            <>
              <h1>Welcome to Inventory Management System</h1>
              <p>Streamline your inventory process with our powerful management tools</p>
              <div className="hero-buttons">
                <Link to="/login" className="hero-button primary">Get Started</Link>
                <Link to="/signup" className="hero-button secondary">Create Account</Link>
              </div>
            </>
          )}
        </div>

        <div className="features-section">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-time Tracking</h3>
              <p>Monitor your inventory levels in real-time</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Access</h3>
              <p>Manage inventory from any device</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Analytics</h3>
              <p>Detailed reports and insights</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Auto Alerts</h3>
              <p>Get notified about low stock levels</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="home-footer">
        <p>© 2025 Inventory Management System. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Home