import React from 'react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

interface DayGridProps {
  days: string[];
  selectedDate: string | null;
  onDaySelect: (date: string) => void;
}

export const DayGrid: React.FC<DayGridProps> = ({ days, selectedDate, onDaySelect }) => {
  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map(day => (
        <button
          key={day}
          onClick={() => onDaySelect(day)}
          className={`
            p-4 rounded-lg transition-colors
            ${selectedDate === day 
              ? 'bg-blue-100 border-2 border-blue-500' 
              : 'bg-white hover:bg-gray-50 border border-gray-200'}
          `}
        >
          {format(new Date(day), 'd', { locale: ar })}
        </button>
      ))}
    </div>
  );
};