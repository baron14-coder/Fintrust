/**
 * Training-lab entry card. Does not collect or transmit credentials.
 */

import React, { useState } from 'react';

export default function DemoHome({ onContinue }) {
  const [displayName, setDisplayName] = useState('');

  return (
    <div className="card">
      <div className="card-header">
        <h2>Open sample dashboard</h2>
      </div>
      <p className="subtitle">
        No sign-in. This button only shows local sample screens. Nothing is sent to a server.
      </p>

      <button type="button" className="btn" onClick={onContinue}>
        View sample dashboard
      </button>

      <div className="card-footer">
        Do not enter real bank passwords anywhere in this lab.
      </div>

      <div className="xss-demo">
        <label htmlFor="display-name">Optional label (local only)</label>
        <p className="xss-notice">Stays in this browser tab as plain text. Never uploaded.</p>
        <input
          id="display-name"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="e.g. Demo viewer"
          autoComplete="off"
        />
        <div className="output">{displayName || '(empty)'}</div>
      </div>
    </div>
  );
}
