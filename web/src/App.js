import React, { useState } from 'react';
import DemoHome from './Login';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="App">
      <div className="demo-banner" role="status">
        FinTrust Training Lab — fictional sample UI for classroom demos. Not a real bank. No real accounts or credentials.
      </div>
      <header className="header">
        <h1 className="logo">FinTrust Lab</h1>
        <div className="header-links">
          <span className="training-badge">Sample data only · Not a live financial service</span>
        </div>
      </header>
      <main className="main">
        {!showDemo ? (
          <>
            <section className="welcome-panel" aria-label="Welcome">
              <h2>FinTrust Training Lab</h2>
              <p>
                This is a fictional classroom sample. It does not connect to real banks, does not verify identity,
                and must not be used with real passwords or personal financial data.
              </p>
              <ul className="trust-list">
                <li>Uses on-device sample numbers only</li>
                <li>Does not send passwords or account secrets</li>
                <li>Built for Security Champions demos</li>
              </ul>
            </section>
            <section className="login-panel" aria-label="Open sample">
              <DemoHome onContinue={() => setShowDemo(true)} />
            </section>
          </>
        ) : (
          <section className="dashboard-panel" aria-label="Sample dashboard">
            <Dashboard onLogout={() => setShowDemo(false)} />
          </section>
        )}
      </main>
      <footer className="app-footer">
        FinTrust Training Lab · fictional sample · no credential collection · © training use only
      </footer>
    </div>
  );
}

export default App;
