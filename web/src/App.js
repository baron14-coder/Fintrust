import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import './App.css';

const SESSION_KEY = 'fintrust_session';

function isValidToken(token) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  return parts.length === 3 && parts.every((part) => part.length > 0);
}

function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidToken(parsed.token) || typeof parsed.email !== 'string') return null;
    return { token: parsed.token, email: parsed.email };
  } catch {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(() => readSession());

  const handleLoginSuccess = (token, email) => {
    if (!isValidToken(token)) return;
    const next = { token, email: email || 'you@example.com' };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setUser(next);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const authed = user && isValidToken(user.token);

  return (
    <div className="App">
      <header className="header">
        <h1 className="logo">FinTrust</h1>
        <div className="header-links">
          <a href="#personal">Personal</a>
          <a href="#business">Business</a>
          {authed && <span className="header-email">{user.email}</span>}
          <span className="training-badge">Security Champions training only</span>
        </div>
      </header>
      <main className="main">
        {!authed ? (
          <>
            <section className="welcome-panel" aria-label="Welcome">
              <h2>Welcome to FinTrust</h2>
              <p>Sign in to manage your accounts, pay bills, and more. We're here to keep your finances simple and secure.</p>
              <ul className="trust-list">
                <li>24/7 access to your accounts</li>
                <li>Secure payments and transfers</li>
                <li>Protected by industry-standard encryption</li>
              </ul>
            </section>
            <section className="login-panel" aria-label="Sign in">
              <Login onSuccess={handleLoginSuccess} />
            </section>
          </>
        ) : (
          <section className="dashboard-panel" aria-label="Accounts">
            <Dashboard authToken={user.token} onLogout={handleLogout} />
          </section>
        )}
      </main>
      <footer className="app-footer">
        <a href="#help">Help</a>
        {' · '}
        <a href="#privacy">Privacy</a>
        {' · '}
        <a href="#terms">Terms of use</a>
        {' · '}
        © FinTrust. For training use only.
      </footer>
    </div>
  );
}

export default App;
