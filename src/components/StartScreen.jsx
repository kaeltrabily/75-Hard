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
            75 HARD
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            A transformative mental toughness program. No compromises. No excuses.
          </p>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', textAlign: 'left', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>The Daily Six</h3>
        <ul style={{ color: 'var(--text-secondary)', listStylePosition: 'inside', lineHeight: '2' }}>
          <li>Two 45-minute workouts (one MUST be outdoors)</li>
          <li>Follow a diet (no cheat meals, no alcohol)</li>
          <li>Drink 1 gallon of water</li>
          <li>Read 10 pages of nonfiction</li>
          <li>Take a progress photo</li>
          <li>No compromises. Zero exceptions.</li>
        </ul>
      </div>

      <button className="btn-primary" onClick={handleStart} style={{ fontSize: '1.25rem', padding: '1rem 3rem' }}>
        {state.failed ? 'Restart Challenge' : 'Commit & Start Day 1'}
      </button>
    </div>
  );
}
