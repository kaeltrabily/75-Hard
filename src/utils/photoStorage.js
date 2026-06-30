import { set, get, keys } from 'idb-keyval';
import { getLogicalDateString } from './dateUtils';

// Store photo as DataURL
export const savePhoto = async (dateStr, dataUrl) => {
  await set(`photo_${dateStr}`, dataUrl);
};

export const getPhoto = async (dateStr) => {
  return await get(`photo_${dateStr}`);
};

export const getDay1Photo = async (startDateStr) => {
  if (!startDateStr) return null;
  return await get(`photo_${startDateStr}`);
};

export const getAllPhotoKeys = async () => {
  const allKeys = await keys();
  return allKeys.filter(k => k.startsWith('photo_')).sort();
};
