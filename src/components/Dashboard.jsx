import React, { useState, useEffect } from 'react';
import { useChallenge } from '../context/ChallengeContext';
import { getDateStringForDay } from '../utils/dateUtils';
import { CheckCircle, Circle, Flame, Droplets, BookOpen, Camera, Utensils, AlertOctagon, Scale, Images, ChevronLeft, ChevronRight, Bell, BellOff, Moon } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';
import WaterTracker from './WaterTracker';
import ReadingLog from './ReadingLog';
import PhotoVault from './PhotoVault';
import DietLog from './DietLog';
import Heatmap from './Heatmap';
import WeightChart from './WeightChart';
import PhotoGallery from './PhotoGallery';
import PrayerTracker from './PrayerTracker';

export default function Dashboard() {
  const { state, currentDayNum, todayData, dispatch } = useChallenge();
  const { permission, requestPermission } = useNotifications();
  
  const [activeModal, setActiveModal] = useState(null); 
  const [viewingDayNum, setViewingDayNum] = useState(currentDayNum);

  // Sync viewing day with current day when it changes (e.g. rollover)
  useEffect(() => {
    setViewingDayNum(currentDayNum);
  }, [currentDayNum]);

  const maxNavigableDay = todayData.dayFinished ? currentDayNum + 1 : currentDayNum;
  const viewingDateStr = getDateStringForDay(state.startDate, viewingDayNum);
  const viewingData = state.days[viewingDateStr] || { workout1: false, workout2: false, diet: false, waterLiters: 0, read: false, photo: false, dayFinished: false };
  const isLocked = viewingDayNum !== currentDayNum || viewingData.dayFinished;

  const handleFail = () => {
    if (window.confirm("Are you sure you want to fail? This will instantly reset you to Day 1. There are NO exceptions.")) {
      dispatch({ type: 'FAIL_CHALLENGE', payload: 'User manually triggered fail protocol.' });
    }
  };

  const tasks = [
    { 
      id: 'photo', 
      label: 'Progress Photo', 
      subLabel: '5:30 AM: The Morning Anchor', 
      description: 'Take the daily progress picture immediately. Do not wait until later; forgetting this is the most common reason people fail on Day 40. Drink your first liter of water.',
      icon: <Camera size={20} />, complete: viewingData.photo, modal: 'photo' 
    },
    { 
      id: 'workout1', 
      label: 'Workout 1 (Outdoor)', 
      subLabel: '6:00 AM – 6:45 AM', 
      description: 'The Session: Log your Runna miles or take a brisk 45-minute recovery walk.\nThe Strategy: Getting this done before the sun fully rises beats the New Damietta heat and ensures your outdoor requirement is locked in before your daughter wakes up or the workday derails you.',
      icon: <Flame size={20} />, complete: viewingData.workout1, modal: null 
    },
    { 
      id: 'diet', 
      label: 'Diet (No Cheats)', 
      subLabel: '7:00 AM & 6:30 PM', 
      description: 'Breakfast: Eat a diet-compliant breakfast. Since convenient delivery options are off the table, this requires meal-prepping protein sources the night before.\nDinner: Focus entirely on Rana and your daughter. Eat a diet-compliant dinner.',
      icon: <Utensils size={20} />, complete: viewingData.diet, modal: 'diet' 
    },
    { 
      id: 'water', 
      label: '4 Liters of Water', 
      subLabel: '8:00 AM - 5:00 PM: Hydration', 
      description: 'The Strategy: Use a marked water bottle at your desk. Aim to finish another 2 liters of water before you leave the office. If you leave the bulk of your gallon for the evening, you will be waking up all night.',
      icon: <Droplets size={20} />, complete: viewingData.waterLiters >= 4, modal: 'water' 
    },
    { 
      id: 'workout2', 
      label: 'Workout 2 (Indoor)', 
      subLabel: '5:30 PM – 6:30 PM', 
      description: 'The Session: Your standard Push/Pull/Legs hypertrophy session tracking with Hevy.',
      icon: <Flame size={20} />, complete: viewingData.workout2, modal: null 
    },
    { 
      id: 'read', 
      label: 'Read 10 Pages', 
      subLabel: '9:30 PM: The Mindset Check', 
      description: 'Finish any freelance client work or drafting. Finish the last of your water. Read 10 pages of nonfiction.',
      icon: <BookOpen size={20} />, complete: viewingData.read, modal: 'read' 
    },
    { 
      id: 'prayers', 
      label: 'Daily Prayers (Salah)', 
      subLabel: '5 Times a Day', 
      description: 'Fajr, Dhuhr, Asr, Maghrib, Isha',
      icon: <Moon size={20} />, complete: Object.values(viewingData.prayers || {}).filter(Boolean).length === 5, modal: 'prayer' 
    },
  ];

  const handleTaskClick = (task) => {
    if (isLocked) return;
    
    if (task.modal) {
      setActiveModal(task.modal);
    } else {
      dispatch({ type: 'TOGGLE_TASK', payload: { task: task.id } });
    }
  };

  return (
    <div style={{ padding: '2rem 0', maxWidth: '600px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button 
              onClick={() => setViewingDayNum(prev => Math.max(1, prev - 1))}
              disabled={viewingDayNum === 1}
              style={{ color: viewingDayNum === 1 ? 'var(--text-muted)' : 'var(--text-primary)', background: 'none', border: 'none', cursor: viewingDayNum === 1 ? 'default' : 'pointer' }}
            >
              <ChevronLeft size={24} />
            </button>
            <h2 style={{ fontSize: '2.5rem', margin: 0 }} className="accent-gradient">DAY {viewingDayNum}</h2>
            <button 
              onClick={() => setViewingDayNum(prev => Math.min(maxNavigableDay, prev + 1))}
              disabled={viewingDayNum === maxNavigableDay}
              style={{ color: viewingDayNum === maxNavigableDay ? 'var(--text-muted)' : 'var(--text-primary)', background: 'none', border: 'none', cursor: viewingDayNum === maxNavigableDay ? 'default' : 'pointer' }}
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              {new Date(viewingDateStr + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>•</span>
            {viewingDayNum === currentDayNum ? 'Keep the streak alive.' : `Viewing Day ${viewingDayNum}`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {permission !== 'granted' && (
            <button className="btn-secondary" onClick={requestPermission} style={{ padding: '0.5rem', color: 'var(--accent-warning)' }} title="Enable Notifications">
              <BellOff size={20} />
            </button>
          )}
          <button className="btn-secondary" onClick={() => setActiveModal('gallery')} style={{ padding: '0.5rem' }} title="Photo Gallery">
            <Images size={20} />
          </button>
          <button className="btn-secondary" onClick={() => setActiveModal('weight')} style={{ padding: '0.5rem' }} title="Log Weight">
            <Scale size={20} />
          </button>
          <button className="btn-secondary" onClick={() => setActiveModal('heatmap')}>
            View Journey
          </button>
        </div>
      </header>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem', opacity: isLocked ? 0.7 : 1 }}>
        {tasks.map(task => (
          <div 
            key={task.id}
            className="glass-panel"
            onClick={() => handleTaskClick(task)}
            style={{
              padding: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: isLocked ? 'default' : 'pointer',
              borderLeft: task.complete ? '4px solid var(--accent-success)' : '4px solid transparent',
              background: task.complete ? 'rgba(16, 185, 129, 0.05)' : 'var(--glass-bg)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ 
                color: task.complete ? '#fff' : 'var(--text-muted)',
                background: task.complete ? 'var(--accent-success)' : 'rgba(255,255,255,0.05)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all var(--transition-fast)'
              }}>
                {task.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ 
                  fontSize: '1.1rem', 
                  fontWeight: 600,
                  color: task.complete ? 'var(--text-primary)' : 'var(--text-secondary)',
                  textDecoration: task.complete ? 'line-through' : 'none'
                }}>
                  {task.label}
                </span>
                {task.subLabel && (
                  <span style={{ fontSize: '0.9rem', color: task.complete ? 'var(--text-secondary)' : 'var(--text-primary)', fontWeight: 500 }}>
                    {task.subLabel}
                  </span>
                )}
                {task.description && (
                  <span style={{ 
                    fontSize: '0.8rem', 
                    color: 'var(--text-muted)', 
                    lineHeight: '1.4',
                    marginTop: '0.25rem',
                    whiteSpace: 'pre-line' 
                  }}>
                    {task.description}
                  </span>
                )}
              </div>
            </div>
            <div style={{ color: task.complete ? 'var(--accent-success)' : 'var(--text-muted)' }}>
              {task.complete ? <CheckCircle /> : <Circle />}
            </div>
          </div>
        ))}
      </section>

      {viewingData.dayFinished && viewingDayNum === currentDayNum && (
        <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--accent-success)', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ color: 'var(--accent-success)' }}>Day Finished!</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Rest up for tomorrow.</p>
        </div>
      )}

      {!isLocked && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <button 
            className="btn-primary"
            style={{ width: '100%', marginBottom: '1rem' }}
            onClick={() => {
              const allDone = tasks.every(t => t.complete);
              if (!allDone) {
                if (window.confirm("You haven't completed all tasks. If you finish the day now, you will fail the challenge. Are you sure?")) {
                  dispatch({ type: 'FAIL_CHALLENGE', payload: 'Finished day without completing the Daily Six.' });
                }
              } else {
                dispatch({ type: 'FINISH_DAY' });
              }
            }}
          >
            <CheckCircle size={20} />
            Finish Day
          </button>
        </div>
      )}

      {!isLocked && (
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={handleFail}
            style={{
              background: 'transparent',
              border: '1px solid var(--accent-primary)',
              color: 'var(--accent-primary)',
              padding: '0.75rem 2rem',
              borderRadius: 'var(--radius-full)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-primary)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent-primary)'; }}
          >
            <AlertOctagon size={18} />
            I FAILED. RESET TO DAY 1.
          </button>
        </div>
      )}

      {/* Modals */}
      {activeModal === 'water' && <WaterTracker onClose={() => setActiveModal(null)} />}
      {activeModal === 'read' && <ReadingLog onClose={() => setActiveModal(null)} />}
      {activeModal === 'photo' && <PhotoVault onClose={() => setActiveModal(null)} />}
      {activeModal === 'diet' && <DietLog onClose={() => setActiveModal(null)} />}
      {activeModal === 'heatmap' && <Heatmap onClose={() => setActiveModal(null)} setViewingDayNum={setViewingDayNum} />}
      {activeModal === 'weight' && <WeightChart onClose={() => setActiveModal(null)} />}
      {activeModal === 'gallery' && <PhotoGallery onClose={() => setActiveModal(null)} />}
      {activeModal === 'prayer' && <PrayerTracker onClose={() => setActiveModal(null)} />}

      <div style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '2rem' }}>
        <button 
          onClick={() => {
            if (window.confirm("WARNING: This will permanently delete all your progress, photos, and settings. Are you absolutely sure?")) {
              localStorage.clear();
              const req = indexedDB.deleteDatabase('keyval-store');
              req.onsuccess = () => window.location.reload();
              req.onerror = () => window.location.reload();
            }
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-primary)',
            fontSize: '0.8rem',
            opacity: 0.5,
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          Reset All App Data (Danger)
        </button>
      </div>
      
    </div>
  );
}
