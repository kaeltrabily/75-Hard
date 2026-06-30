import React, { useState } from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';

export default function WaterTracker({ onClose }) {
  const { todayData, dispatch } = useChallenge();
  const [liters, setLiters] = useState(todayData.waterLiters || 0);

  const handleSave = () => {
    dispatch({ type: 'UPDATE_WATER', payload: parseFloat(liters) });
    onClose();
  };

  const percentage = Math.min((liters / 4) * 100, 100);

  return (
    <Modal title="Water Tracker" onClose={onClose}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '4rem', margin: 0, color: 'var(--accent-secondary)' }}>
          {parseFloat(liters).toFixed(2)} <span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>L</span>
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Goal: 4 Liters</p>
      </div>

      <div style={{ 
        height: '24px', 
        background: 'var(--bg-tertiary)', 
        borderRadius: 'var(--radius-full)', 
        overflow: 'hidden',
        marginBottom: '2rem'
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: 'var(--accent-secondary)',
          transition: 'width var(--transition-normal)'
        }} />
      </div>

      <input 
        type="range" 
        min="0" 
        max="4" 
        step="0.25"
        value={liters}
        onChange={(e) => setLiters(e.target.value)}
        style={{ width: '100%', marginBottom: '2rem' }}
      />

      <button className="btn-primary" style={{ width: '100%' }} onClick={handleSave}>
        Log Water
      </button>
    </Modal>
  );
}
