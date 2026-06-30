import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useChallenge } from '../context/ChallengeContext';

const NOTIFICATION_SCHEDULE = [
  { time: '05:30', title: 'The Morning Anchor', body: 'Take your progress picture now & drink your first liter of water.' },
  { time: '06:00', title: 'Workout 1 (Outdoor)', body: 'Time for your Runna miles or a brisk 45-min walk.' },
  { time: '07:00', title: 'Breakfast Time', body: 'Eat a diet-compliant breakfast with the family.' },
  { time: '08:00', title: 'Hydration Check', body: 'Workday starts. Keep that marked water bottle nearby.' },
  { time: '17:30', title: 'Workout 2 (Indoor)', body: 'Time for your Push/Pull/Legs session!' },
  { time: '21:30', title: 'The Mindset Check', body: 'Wind down and read your 10 pages.' }
];

export function useNotifications() {
  const { todayData } = useChallenge();
  const [permission, setPermission] = useState(
    'Notification' in window ? Notification.permission : 'denied'
  );

  const requestPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      setPermission(perm);
    }
  };

  useEffect(() => {
    const checkTime = () => {
      if (todayData?.dayFinished) return; // Don't nag if they finished the day

      if (!('Notification' in window) || Notification.permission !== 'granted') {
        return;
      }

      const now = new Date();
      const currentTimeStr = format(now, 'HH:mm');
      const todayStr = format(now, 'yyyy-MM-dd');
      
      const sentKey = `notifications_sent_${todayStr}`;
      const sent = JSON.parse(localStorage.getItem(sentKey) || '[]');

      const scheduled = NOTIFICATION_SCHEDULE.find(s => s.time === currentTimeStr);
      
      if (scheduled && !sent.includes(scheduled.time)) {
        new Notification(scheduled.title, {
          body: scheduled.body,
          icon: '/favicon.ico' // Assuming a default favicon exists
        });
        
        sent.push(scheduled.time);
        localStorage.setItem(sentKey, JSON.stringify(sent));
      }
    };

    // Check every 30 seconds
    const interval = setInterval(checkTime, 30000);
    checkTime(); // Initial check

    return () => clearInterval(interval);
  }, [todayData?.dayFinished]);

  return { permission, requestPermission };
}
