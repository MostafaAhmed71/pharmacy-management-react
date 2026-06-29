import React from 'react';
import { Calculator } from 'lucide-react';

interface MonthlyStatsProps {
  totalBurden: number;
  totalActualAmount: number;
  difference: number;
}

export const MonthlyStats: React.FC<MonthlyStatsProps> = ({
  totalBurden,
  totalActualAmount,
  difference
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Calculator className="text-blue-600" size={24} />
        <h2 className="text-xl font-bold">إحصائيات الشهر</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600 mb-1">إجمالي قيم التحمل</h3>
          <p className="text-2xl font-bold text-blue-600">{totalBurden.toFixed(2)}</p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-600 mb-1">إجمالي المبالغ الفعلية</h3>
          <p className="text-2xl font-bold text-green-600">{totalActualAmount.toFixed(2)}</p>
        </div>

        <div className={`p-4 rounded-lg ${difference >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
          <h3 className="text-sm font-medium text-gray-600 mb-1">
            {difference >= 0 ? 'إجمالي الزيادة' : 'إجمالي العجز'}
          </h3>
          <p className={`text-2xl font-bold ${difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {Math.abs(difference).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};