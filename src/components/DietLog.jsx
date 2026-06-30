import React, { useState } from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';

export default function DietLog({ onClose }) {
  const { todayData, dispatch } = useChallenge();
  const [log, setLog] = useState(todayData.frictionLog || '');
  const [confirmed, setConfirmed] = useState(todayData.diet);

  const handleSave = () => {
    if (confirmed) {
      dispatch({ type: 'LOG_FRICTION', payload: log });
    } else {
      dispatch({ type: 'TOGGLE_TASK', payload: { task: 'diet', value: false } });
    }
    onClose();
  };

  return (
    <Modal title="Diet Commitment" onClose={onClose}>
      <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid var(--accent-primary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
        <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Friction Log</h4>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          To deter impulsive cheating, explicitly state that you followed your chosen diet today with ZERO exceptions (no alcohol, no cheat meals, not even a bite).
        </p>
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', cursor: 'pointer', paddingBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
        <input 
          type="checkbox" 
          checked={confirmed} 
          onChange={(e) => setConfirmed(e.target.checked)} 
          style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--accent-primary)' }}
        />
        <span style={{ fontWeight: 500, fontSize: '1.1rem' }}>I confirm I strictly followed my diet today.</span>
      </label>

      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Vitamins & Supplements</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', 
          gap: '1rem' 
        }}>
          {['Creatine', 'Vitamin D', 'B Complex', 'Omega 3', 'Magnesium', 'Zinc', 'Sugarlo', 'Lantus'].map(supp => (
            <label key={supp} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                checked={!!(todayData.supplements && todayData.supplements[supp])}
                onChange={() => dispatch({ type: 'TOGGLE_SUPPLEMENT', payload: { supplement: supp } })}
                style={{ accentColor: 'var(--accent-primary)' }}
              />
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{supp}</span>
            </label>
          ))}
        </div>
      </div>

      {confirmed && (
        <textarea
          value={log}
          onChange={(e) => setLog(e.target.value)}
          placeholder="Optional: What was the hardest craving you resisted today?"
          rows={3}
          style={{
            width: '100%',
            padding: '1rem',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontFamily: 'inherit',
            marginBottom: '2rem',
            resize: 'vertical'
          }}
        />
      )}

      <button className="btn-primary" style={{ width: '100%' }} onClick={handleSave}>
        {confirmed ? 'Log Diet Success' : 'Cancel'}
      </button>
    </Modal>
  );
}
