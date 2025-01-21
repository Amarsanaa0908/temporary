import { useEffect, useState } from 'react';

const useDaysTimer = (days = 90) => {
  const DAYS_IN_SECONDS = days * 24 * 60 * 60; // Total seconds for days

  const [timeLeft, setTimeLeft] = useState(DAYS_IN_SECONDS);

  useEffect(() => {
    const START_TIME_KEY = 'TIMER_START';
    const current = Math.floor(Date.now() / 1000); // Current time in seconds

    // Check if there's a saved start time in sessionStorage
    const savedStartTime = sessionStorage.getItem(START_TIME_KEY);

    if (savedStartTime) {
      const elapsedTime = current - parseInt(savedStartTime, 10);
      const remainingTime = DAYS_IN_SECONDS - elapsedTime;

      if (remainingTime <= 0) {
        setTimeLeft(0);
        sessionStorage.removeItem(START_TIME_KEY); // Clear the timer after it ends
      } else {
        setTimeLeft(remainingTime);
      }
    } else {
      // Save the current time as the start time
      sessionStorage.setItem(START_TIME_KEY, current.toString());
    }

    // Set up the interval to count down
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, [DAYS_IN_SECONDS]);

  // Helper function to format time
  const getTimeItems = (secs) => {
    const days = Math.floor(secs / (24 * 60 * 60));
    const hours = Math.floor((secs % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((secs % (60 * 60)) / 60);
    const seconds = secs % 60;

    return { days, hours, minutes, seconds };
  };

  return getTimeItems(timeLeft);
};

export default useDaysTimer;
