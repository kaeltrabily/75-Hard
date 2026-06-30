import React, { useState } from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function WeightChart({ onClose }) {
  const { state, todayData, dispatch, currentDayNum } = useChallenge();
  const [weightInput, setWeightInput] = useState(todayData.weight || '');

  const handleSave = () => {
    if (weightInput) {
      dispatch({ type: 'LOG_WEIGHT', payload: parseFloat(weightInput) });
    }
  };

  // Prepare chart data (mocking 7-day moving average conceptually)
  // We'll extract past 7 days from state.days
  const labels = [];
  const rawData = [];
  
  // Sort dates
  const sortedDates = Object.keys(state.days).sort();
  sortedDates.forEach(date => {
    const w = state.days[date].weight;
    if (w) {
      labels.push(date.substring(5)); // MM-DD
      rawData.push(w);
    }
  });

  const chartData = {
    labels,
    datasets: [
      {
        fill: true,
        label: 'Weight',
        data: rawData,
        borderColor: 'rgba(244, 63, 94, 0.8)', // accent-primary
        backgroundColor: 'rgba(244, 63, 94, 0.1)',
        tension: 0.4, // Smoothed line
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: 'rgba(255, 255, 255, 0.5)' }
      },
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(255, 255, 255, 0.5)' }
      }
    }
  };

  return (
    <Modal title="Weight Tracker (kg)" onClose={onClose}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
        <input 
          type="number" 
          step="0.1"
          placeholder="e.g. 85.5"
          value={weightInput}
          onChange={(e) => setWeightInput(e.target.value)}
          style={{
            flex: 1,
            padding: '1rem',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontSize: '1.25rem'
          }}
        />
        <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>kg</span>
        <button 
          className="btn-primary" 
          onClick={handleSave} 
          disabled={todayData.dayFinished}
          style={{ opacity: todayData.dayFinished ? 0.5 : 1, cursor: todayData.dayFinished ? 'not-allowed' : 'pointer' }}
        >
          Log
        </button>
      </div>

      <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
        <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', textAlign: 'center' }}>Trendline</h4>
        {rawData.length > 0 ? (
          <Line options={options} data={chartData} />
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No weight data yet.</p>
        )}
      </div>
    </Modal>
  );
}
