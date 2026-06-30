import React from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';
import { CheckCircle, Circle } from 'lucide-react';

const PRAYERS = [
  { id: 'fajr', name: 'Fajr', time: 'Dawn' },
  { id: 'dhuhr', name: 'Dhuhr', time: 'Midday' },
  { id: 'asr', name: 'Asr', time: 'Afternoon' },
  { id: 'maghrib', name: 'Maghrib', time: 'Sunset' },
  { id: 'isha', name: 'Isha', time: 'Night' }
];

export default function PrayerTracker({ onClose }) {
  const { todayData, dispatch } = useChallenge();

  const handleToggle = (prayerId) => {
    dispatch({ type: 'TOGGLE_PRAYER', payload: { prayer: prayerId } });
  };

  const prayers = todayData.prayers || {};
  const allComplete = PRAYERS.every(p => prayers[p.id]);

  return (
    <Modal title="Daily Prayers (Salah)" onClose={onClose}>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Track your 5 daily prayers to complete this requirement.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {PRAYERS.map(prayer => {
          const isComplete = !!prayers[prayer.id];
          return (
            <div 
              key={prayer.id}
              onClick={() => handleToggle(prayer.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                background: isComplete ? 'rgba(16, 185, 129, 0.05)' : 'var(--bg-tertiary)',
                border: '1px solid',
                borderColor: isComplete ? 'var(--accent-success)' : 'var(--glass-border)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div>
                <span style={{ display: 'block', fontSize: '1.1rem', fontWeight: 600, color: isComplete ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {prayer.name}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {prayer.time}
                </span>
              </div>
              <div style={{ color: isComplete ? 'var(--accent-success)' : 'var(--text-muted)' }}>
                {isComplete ? <CheckCircle size={24} /> : <Circle size={24} />}
              </div>
            </div>
          );
        })}
      </div>

      <button 
        className={allComplete ? "btn-primary" : "btn-secondary"} 
        style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} 
        onClick={onClose}
      >
        {allComplete ? (
          <>
            <CheckCircle size={20} /> All Prayers Completed
          </>
        ) : 'Close'}
      </button>
    </Modal>
  );
}
