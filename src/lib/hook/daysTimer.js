import { useEffect, useState } from 'react';

const WELCOME_END_DATE = process.env.NEXT_PUBLIC_WELCOME_END_DATE;

const useDaysTimer = () => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const nowDate = new Date();
      const endDate = new Date(WELCOME_END_DATE);

      // endDate.setFullYear(nowDate.getFullYear()); // Adjust year if the target date has passed for the nowDate year
      if (nowDate > endDate) {
        endDate.setFullYear(nowDate.getFullYear() + 1);
      }

      const diff = endDate - nowDate;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      WELCOME_END_DATE && setTimeRemaining({ days, hours, minutes, seconds });
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return timeRemaining;
};

export default useDaysTimer;
