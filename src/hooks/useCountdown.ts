import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

function calculateTimeLeft(targetTimestamp: number): CountdownState {
  const now = Date.now();
  const diff = targetTimestamp - now;

  if (Number.isNaN(targetTimestamp) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isFinished: false,
  };
}

export function useCountdown(dateISO: string): CountdownState {
  const targetTimestamp = new Date(dateISO).getTime();
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    calculateTimeLeft(targetTimestamp)
  );

  useEffect(() => {
    const update = () => {
      setCountdown(calculateTimeLeft(targetTimestamp));
    };

    update();
    const intervalId = window.setInterval(update, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetTimestamp]);

  return countdown;
}
