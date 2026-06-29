import React from 'react';
import { Calculator } from 'lucide-react';

interface DailyStatsProps {
  totalBurden: number;
  actualAmount: string;
  difference: number;
  isDayClosed: boolean;
  onActualAmountChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DailyStats: React.FC<DailyStatsProps> = ({
  totalBurden,
  actualAmount,
  difference,
  isDayClosed,
  onActualAmountChange,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-blue-100 p-4 rounded-lg">
        <div className="flex items-center gap-3">
          <Calculator className="text-blue-600" size={24} />
          <div>
            <h3 className="font-semibold text-gray-700">إجمالي قيمة التحمل</h3>
            <p className="text-2xl font-bold text-blue-700">{totalBurden.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg">
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">المبلغ الفعلي</h3>
          <input
            type="number"
            value={actualAmount}
            onChange={onActualAmountChange}
            placeholder="أدخل المبلغ الفعلي..."
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            min="0"
            step="0.01"
            disabled={isDayClosed}
          />
        </div>
      </div>

      <div className={`p-4 rounded-lg ${difference >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
        <div>
          <h3 className="font-semibold text-gray-700">الفرق (الزيادة/العجز)</h3>
          <p className={`text-2xl font-bold ${difference >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            {difference.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};