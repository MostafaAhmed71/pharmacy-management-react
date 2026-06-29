import { useState, useEffect } from 'react';
import { dayStatusService } from '../services/dayStatusService';

export const useDayStatus = () => {
  const [isDayClosed, setIsDayClosed] = useState(false);

  useEffect(() => {
    const checkDayStatus = async () => {
      const today = new Date().toISOString().split('T')[0];
      const closed = await dayStatusService.isDayClosed(today);
      setIsDayClosed(closed);
    };

    checkDayStatus();
  }, []);

  return isDayClosed;
};