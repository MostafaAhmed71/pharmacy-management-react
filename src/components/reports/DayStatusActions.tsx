import React from 'react';
import { Lock, Unlock } from 'lucide-react';

interface DayStatusActionsProps {
  isDayClosed: boolean;
  isLoading: boolean;
  onClose: () => void;
  onReopen: () => void;
  actualAmountEntered: boolean;
}

export const DayStatusActions: React.FC<DayStatusActionsProps> = ({
  isDayClosed,
  isLoading,
  onClose,
  onReopen,
  actualAmountEntered
}) => {
  if (isLoading) {
    return (
      <button disabled className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-400 text-white cursor-not-allowed">
        <Lock size={20} />
        جاري المعالجة...
      </button>
    );
  }

  if (isDayClosed) {
    return (
      <button
        onClick={onReopen}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-600 text-white hover:bg-yellow-700 transition-colors"
      >
        <Unlock size={20} />
        إعادة فتح اليوم
      </button>
    );
  }

  return (
    <button
      onClick={onClose}
      disabled={!actualAmountEntered}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
    >
      <Lock size={20} />
      إغلاق اليوم
    </button>
  );
};