import { useEffect, useState } from 'react';

const useDaysTimer = (targetDate) => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const current = new Date();
      const nextDate = new Date(targetDate);

      // nextDate.setFullYear(current.getFullYear()); // Adjust year if the target date has passed for the current year
      if (current > nextDate) {
        nextDate.setFullYear(current.getFullYear() + 1);
      }

      const diff = nextDate - current;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      targetDate && setTimeRemaining({ days, hours, minutes, seconds });
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [targetDate]);

  return timeRemaining;
};

export default useDaysTimer;
