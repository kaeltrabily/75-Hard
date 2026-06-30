import React, { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { useChallenge } from '../context/ChallengeContext';
import { savePhoto, getPhoto, getDay1Photo } from '../utils/photoStorage';
import { getLogicalDateString } from '../utils/dateUtils';
import { Upload } from 'lucide-react';

export default function PhotoVault({ onClose }) {
  const { state, dispatch } = useChallenge();
  const [todayPhotoUrl, setTodayPhotoUrl] = useState(null);
  const [day1PhotoUrl, setDay1PhotoUrl] = useState(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const fileInputRef = useRef(null);

  const todayStr = getLogicalDateString();

  useEffect(() => {
    async function loadPhotos() {
      const p1 = await getDay1Photo(state.startDate);
      if (p1) setDay1PhotoUrl(p1);

      const pToday = await getPhoto(todayStr);
      if (pToday) setTodayPhotoUrl(pToday);
    }
    loadPhotos();
  }, [state.startDate, todayStr]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      await savePhoto(todayStr, dataUrl);
      setTodayPhotoUrl(dataUrl);
      dispatch({ type: 'TOGGLE_TASK', payload: { task: 'photo', value: true } });
    };
    reader.readAsDataURL(file);
  };

  return (
    <Modal title="Progress Photo Vault" onClose={onClose}>
      
      {!todayPhotoUrl ? (
        <div 
          style={{
            border: '2px dashed var(--glass-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '3rem',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)'
          }}
          onClick={() => fileInputRef.current.click()}
        >
          <Upload size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
          <h4 style={{ marginBottom: '0.5rem' }}>Upload Today's Photo</h4>
          <p style={{ color: 'var(--text-muted)' }}>Tap to browse or take a picture.</p>
        </div>
      ) : (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ fontWeight: 600 }}>Day 1</span>
            <span style={{ fontWeight: 600 }}>Today</span>
          </div>
          
          {day1PhotoUrl && todayPhotoUrl ? (
            <div style={{ position: 'relative', width: '100%', aspectRatio: '3/4', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#000' }}>
              {/* Day 1 Image (Background) */}
              <img 
                src={day1PhotoUrl} 
                alt="Day 1" 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
              
              {/* Today Image (Foreground with clip-path) */}
              <img 
                src={todayPhotoUrl} 
                alt="Today" 
                style={{ 
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover',
                  clipPath: `inset(0 0 0 ${sliderPosition}%)`
                }}
              />
              
              {/* Slider Input */}
              <input 
                type="range" 
                min="0" max="100" 
                value={sliderPosition} 
                onChange={e => setSliderPosition(e.target.value)}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 0,
                  width: '100%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  opacity: 0.7,
                  cursor: 'ew-resize'
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${sliderPosition}%`,
                width: '4px',
                background: 'white',
                boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                transform: 'translateX(-50%)',
                pointerEvents: 'none'
              }} />
            </div>
          ) : (
            <div style={{ width: '100%', aspectRatio: '3/4', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
               <img src={todayPhotoUrl} alt="Today" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
        </div>
      )}

      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleFileChange}
      />

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        {todayPhotoUrl && (
          <button className="btn-secondary" style={{ flex: 1 }} onClick={() => fileInputRef.current.click()}>
            Retake
          </button>
        )}
        <button className="btn-primary" style={{ flex: 1 }} onClick={onClose}>
          Done
        </button>
      </div>

    </Modal>
  );
}
