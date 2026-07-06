import React from 'react';
import { useChallenge } from '../context/ChallengeContext';

export default function StartScreen() {
  const { dispatch, state } = useChallenge();

  const handleStart = () => {
    dispatch({ type: 'START_CHALLENGE' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
      {state.failed ? (
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ color: 'var(--accent-primary)', fontSize: '3rem', marginBottom: '1rem' }}>YOU FAILED</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>{state.failReason}</p>
          <p style={{ marginTop: '1rem' }}>It's time to start from Day 1 again.</p>
        </div>
      ) : (
        <div style={{ marginBottom: '2rem' }}>
          <h1 className="text-gradient" style={{ fontSize: '4rem', marginBottom: '1rem', letterSpacing: '-2px' }}>
            75 SOFT
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            A sustainable lifestyle building program. Build habits, build discipline.
          </p>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', textAlign: 'left', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>The Daily Checklist</h3>
        <ul style={{ color: 'var(--text-secondary)', listStylePosition: 'inside', lineHeight: '2' }}>
          <li>One 45-minute workout</li>
          <li>Follow a strict diet (no cheat meals)</li>
          <li>Drink 4 liters of water</li>
          <li>Read 10 pages of any book</li>
          <li>Take a progress photo</li>
          <li>Complete 5 Daily Prayers (Salah)</li>
        </ul>
      </div>

      <button className="btn-primary" onClick={handleStart} style={{ fontSize: '1.25rem', padding: '1rem 3rem' }}>
        {state.failed ? 'Restart Challenge' : 'Commit & Start Day 1'}
      </button>
    </div>
  );
}
