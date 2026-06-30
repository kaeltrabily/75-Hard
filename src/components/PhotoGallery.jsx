import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { getAllPhotoKeys, getPhoto } from '../utils/photoStorage';

export default function PhotoGallery({ onClose }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAllPhotos() {
      try {
        const keys = await getAllPhotoKeys();
        const loadedPhotos = await Promise.all(
          keys.map(async (key) => {
            const dateStr = key.substring(6); // remove 'photo_' prefix
            const dataUrl = await getPhoto(dateStr);
            return { date: dateStr, url: dataUrl };
          })
        );
        // Sort descending so newest is first
        loadedPhotos.sort((a, b) => b.date.localeCompare(a.date));
        setPhotos(loadedPhotos.filter(p => p.url));
      } catch (err) {
        console.error("Failed to load photos", err);
      } finally {
        setLoading(false);
      }
    }
    
    loadAllPhotos();
  }, []);

  return (
    <Modal title="Progress Gallery" onClose={onClose}>
      {loading ? (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading photos...</p>
      ) : photos.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No progress photos found. Start uploading!</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: '1rem',
          maxHeight: '60vh',
          overflowY: 'auto',
          paddingRight: '0.5rem'
        }}>
          {photos.map((photo, index) => (
            <div key={photo.date} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ 
                aspectRatio: '3/4', 
                borderRadius: 'var(--radius-md)', 
                overflow: 'hidden',
                background: 'var(--bg-tertiary)'
              }}>
                <img 
                  src={photo.url} 
                  alt={`Progress on ${photo.date}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                {photo.date}
              </span>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
