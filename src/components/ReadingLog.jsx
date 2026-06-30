import React, { useState } from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';

export default function ReadingLog({ onClose }) {
  const { todayData, dispatch } = useChallenge();
  const [log, setLog] = useState(todayData.readLog || '');

  const handleSave = () => {
    dispatch({ type: 'LOG_READING', payload: log });
    onClose();
  };

  return (
    <Modal title="Reading Log (10 Pages)" onClose={onClose}>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        What did you read today? (Book title, key takeaway, etc.)
      </p>
      <textarea
        value={log}
        onChange={(e) => setLog(e.target.value)}
        placeholder="e.g. Read Atomic Habits. Key takeaway: 1% better every day."
        rows={4}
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
      <button className="btn-primary" style={{ width: '100%' }} onClick={handleSave}>
        Log Reading
      </button>
    </Modal>
  );
}
