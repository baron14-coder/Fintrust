/**
 * Sample dashboard using only in-browser demo data.
 * No remote API calls and no cross-account lookups.
 */

import React, { useState } from 'react';

const DEMO_ACCOUNT = {
  id: 'demo-1',
  email: 'demo.user@example.invalid',
  balance: 1250.5,
};

const DEMO_TRANSACTIONS = [
  { id: 'T1', date: '2026-12-09', description: 'Sample salary credit', amount: 1200, type: 'credit' },
  { id: 'T2', date: '2026-12-08', description: 'Sample card payment', amount: -45.32, type: 'debit' },
  { id: 'T3', date: '2026-12-07', description: 'Sample utilities', amount: -62, type: 'debit' },
];

export default function Dashboard({ onLogout }) {
  const [view, setView] = useState('overview');
  const account = DEMO_ACCOUNT;

  const nav = [
    { id: 'overview', label: 'Overview' },
    { id: 'transfer', label: 'Transfer (sample)' },
    { id: 'pay', label: 'Pay a bill (sample)' },
    { id: 'statements', label: 'Statements' },
    { id: 'chatbot', label: 'Support chatbot' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Sample accounts</h2>
          <p className="dashboard-welcome">
            Local demo data only. No live balances, transfers, or statements are loaded from a server.
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={onLogout}>
          Back to intro
        </button>
      </div>

      <nav className="dashboard-nav" aria-label="Sample sections">
        {nav.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`dashboard-nav-btn ${view === id ? 'active' : ''}`}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {view === 'overview' && <Overview account={account} />}
      {view === 'transfer' && <Transfer account={account} />}
      {view === 'pay' && <PayBill />}
      {view === 'statements' && <Statements />}
      {view === 'chatbot' && <Chatbot />}
    </div>
  );
}

function Overview({ account }) {
  return (
    <>
      <div className="account-card">
        <div className="account-card-header">
          <span className="account-type">Sample current account</span>
          <span className="account-id">Demo {account.id}</span>
        </div>
        <div className="account-balance">
          <span className="account-balance-label">Sample available balance</span>
          <span className="account-balance-amount">
            £{Number(account.balance).toLocaleString('en-GB', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="account-meta">{account.email}</div>
      </div>
      <div className="dashboard-section">
        <h3>Recent sample activity</h3>
        <ul className="activity-list">
          {DEMO_TRANSACTIONS.map((t) => (
            <li key={t.id}>
              <span className="activity-desc">{t.description}</span>
              <span className={`activity-amount ${t.amount >= 0 ? 'positive' : 'negative'}`}>
                {t.amount >= 0 ? '+' : ''}£{Math.abs(Number(t.amount)).toFixed(2)}
              </span>
              <span className="activity-date">{t.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Transfer({ account }) {
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({
      type: 'success',
      message: 'Sample only — nothing was sent. No money moved.',
      ref: `DEMO-${Date.now()}`,
    });
    setAmount('');
    setReference('');
    setToAccount('');
  };

  return (
    <div className="form-card">
      <h3>Sample transfer</h3>
      <p className="form-card-desc">Practice form only. Submitting stays in this browser and never calls an API.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="transfer-from">From (sample)</label>
          <input
            id="transfer-from"
            type="text"
            value={`Demo ${account.id} – £${Number(account.balance).toFixed(2)}`}
            readOnly
            className="input-readonly"
          />
        </div>
        <div className="form-group">
          <label htmlFor="transfer-to">To (sample label)</label>
          <input
            id="transfer-to"
            type="text"
            value={toAccount}
            onChange={(e) => setToAccount(e.target.value)}
            placeholder="e.g. Sample payee"
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label htmlFor="transfer-amount">Amount (£)</label>
          <input
            id="transfer-amount"
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="transfer-ref">Reference</label>
          <input
            id="transfer-ref"
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Optional"
            autoComplete="off"
          />
        </div>
        <button type="submit" className="btn">
          Simulate transfer
        </button>
      </form>
      {status && (
        <div className={`message ${status.type === 'success' ? 'success' : 'error'}`} role="alert">
          {status.message}
          {status.ref && <div className="message-ref">Ref: {status.ref}</div>}
        </div>
      )}
    </div>
  );
}

function PayBill() {
  const [payee, setPayee] = useState('');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({
      type: 'success',
      message: 'Sample only — payment was not scheduled anywhere.',
      ref: `DEMO-PAY-${Date.now()}`,
    });
    setPayee('');
    setAmount('');
    setReference('');
  };

  return (
    <div className="form-card">
      <h3>Sample bill payment</h3>
      <p className="form-card-desc">Practice form only. No payee receives money or data.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="payee">Payee name (sample)</label>
          <input
            id="payee"
            type="text"
            value={payee}
            onChange={(e) => setPayee(e.target.value)}
            placeholder="e.g. Sample Utilities"
            required
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label htmlFor="pay-amount">Amount (£)</label>
          <input
            id="pay-amount"
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="pay-ref">Reference</label>
          <input
            id="pay-ref"
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Sample reference"
            autoComplete="off"
          />
        </div>
        <button type="submit" className="btn">
          Simulate payment
        </button>
      </form>
      {status && (
        <div className={`message ${status.type === 'success' ? 'success' : 'error'}`} role="alert">
          {status.message}
          {status.ref && <div className="message-ref">Ref: {status.ref}</div>}
        </div>
      )}
    </div>
  );
}

function Statements() {
  return (
    <div className="form-card">
      <h3>Sample statements</h3>
      <p className="form-card-desc">
        Fixed demo transactions for the sample account only. There is no account-ID lookup.
      </p>
      <ul className="activity-list" style={{ marginTop: '1rem' }}>
        {DEMO_TRANSACTIONS.map((t) => (
          <li key={t.id}>
            <span className="activity-desc">{t.description}</span>
            <span className={`activity-amount ${t.amount >= 0 ? 'positive' : 'negative'}`}>
              {t.amount >= 0 ? '+' : ''}£{Number(t.amount).toFixed(2)}
            </span>
            <span className="activity-date">{t.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi — this is a local sample chatbot. Replies stay in your browser and are not sent to a server.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = { id: Date.now(), sender: 'user', text: trimmed };
    const botMessage = {
      id: Date.now() + 1,
      sender: 'bot',
      text: `Sample reply (local only): you said “${trimmed}”.`,
    };
    setMessages((current) => [...current, userMessage, botMessage]);
    setInput('');
  };

  return (
    <div className="chatbot-card">
      <h3>Sample support chatbot</h3>
      <p className="form-card-desc">On-device mock. No messages leave this page.</p>
      <div className="chatbot-window" aria-live="polite">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chatbot-message ${m.sender === 'bot' ? 'chatbot-message-bot' : 'chatbot-message-user'}`}
          >
            <span className="chatbot-message-sender">{m.sender === 'bot' ? 'Sample bot' : 'You'}</span>
            <p className="chatbot-message-text">{m.text}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="chatbot-form">
        <div className="chatbot-input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a sample question"
            autoComplete="off"
          />
          <button type="submit" className="btn">
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
