import React from 'react';

interface DayStatsProps {
  totalBurden: number;
  actualAmount: number;
}

export const DayStats: React.FC<DayStatsProps> = ({ totalBurden, actualAmount }) => {
  const difference = actualAmount - totalBurden;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="text-sm font-medium text-gray-600 mb-1">إجمالي قيمة التحمل</h3>
        <p className="text-xl font-bold text-blue-600">{totalBurden.toFixed(2)}</p>
      </div>
      
      <div className="bg-green-50 p-4 rounded-lg">
        <h3 className="text-sm font-medium text-gray-600 mb-1">المبلغ الفعلي</h3>
        <p className="text-xl font-bold text-green-600">{actualAmount.toFixed(2)}</p>
      </div>
      
      <div className={`p-4 rounded-lg ${difference >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
        <h3 className="text-sm font-medium text-gray-600 mb-1">
          {difference >= 0 ? 'الزيادة' : 'العجز'}
        </h3>
        <p className={`text-xl font-bold ${difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {Math.abs(difference).toFixed(2)}
        </p>
      </div>
    </div>
  );
};
