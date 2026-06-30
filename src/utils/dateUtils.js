import { subHours, startOfDay, format, differenceInDays, addDays } from 'date-fns';

// 3:00 AM threshold for rollover
const ROLLOVER_HOUR_THRESHOLD = 3; 

/**
 * Returns the "logical" current date. 
 * If it's 2:30 AM on Oct 5th, it returns Oct 4th.
 * If it's 8:00 AM on Oct 5th, it returns Oct 5th.
 */
export const getLogicalDate = () => {
  const now = new Date();
  // Subtract the threshold hours. 
  // If it's < 3AM, it gets pushed back to the previous day.
  const logicalTime = subHours(now, ROLLOVER_HOUR_THRESHOLD);
  return startOfDay(logicalTime);
};

export const getLogicalDateString = () => {
  return format(getLogicalDate(), 'yyyy-MM-dd');
};

/**
 * Calculate the current day of the challenge (1 to 75)
 * @param {string} startDateString - The start date in 'yyyy-MM-dd'
 */
export const calculateCurrentDay = (startDateString) => {
  if (!startDateString) return 0;
  const start = new Date(startDateString);
  const current = getLogicalDate();
  const diff = differenceInDays(current, start);
  return diff + 1; // Day 1 is the start day
};

export const getDateStringForDay = (startDateString, dayNum) => {
  if (!startDateString) return null;
  const start = startOfDay(new Date(startDateString));
  const target = addDays(start, dayNum - 1);
  return format(target, 'yyyy-MM-dd');
};