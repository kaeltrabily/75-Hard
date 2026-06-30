import React from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';
import { getDateStringForDay } from '../utils/dateUtils';

export default function Heatmap({ onClose, setViewingDayNum }) {
  const { currentDayNum, state, todayData } = useChallenge();

  const totalDays = 75;
  const blocks = Array.from({ length: totalDays }, (_, i) => i + 1);

  // Determine max navigable day
  const maxNavigableDay = todayData.dayFinished ? currentDayNum + 1 : currentDayNum;

  return (
    <Modal title="75-Day Journey" onClose={onClose}>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        You are on Day {currentDayNum} of 75. Keep pushing.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(24px, 1fr))',
        gap: '8px',
        marginBottom: '2rem'
      }}>
        {blocks.map(day => {
          const dateStr = getDateStringForDay(state.startDate, day);
          const dayState = state.days[dateStr];
          const isFinished = dayState?.dayFinished;
          
          const isCurrent = day === currentDayNum;
          const isNavigable = day <= maxNavigableDay;
          
          let bgColor = 'var(--bg-tertiary)';
          let borderColor = 'var(--glass-border)';
          let cursor = 'default';

          if (isFinished) {
            bgColor = 'rgba(16, 185, 129, 0.2)'; // Green
            borderColor = 'var(--accent-success)';
          } else if (isCurrent) {
            bgColor = 'rgba(245, 158, 11, 0.2)'; // Yellow
            borderColor = 'var(--accent-warning)';
          }

          if (isNavigable) {
            cursor = 'pointer';
          }

          return (
            <div 
              key={day}
              title={`Day ${day}`}
              onClick={() => {
                if (isNavigable) {
                  setViewingDayNum(day);
                  onClose();
                }
              }}
              style={{
                aspectRatio: '1/1',
                background: bgColor,
                border: `1px solid ${borderColor}`,
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.6rem',
                color: isNavigable ? 'var(--text-primary)' : 'transparent',
                transition: 'all var(--transition-fast)',
                cursor
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      <button className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
        Close
      </button>
    </Modal>
  );
}
