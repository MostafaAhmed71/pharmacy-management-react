import React from 'react';
import { FileText, DollarSign, ArrowUpDown } from 'lucide-react';

interface DayClosingStatsProps {
  totalPrescriptions: number;
  totalBurden: number;
  actualAmount: number;
  difference: number;
}

export const DayClosingStats: React.FC<DayClosingStatsProps> = ({
  totalPrescriptions,
  totalBurden,
  actualAmount,
  difference
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">إحصائيات اليوم</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="text-blue-600" size={20} />
            <h4 className="font-medium text-gray-700">عدد الروشتات</h4>
          </div>
          <p className="text-2xl font-bold text-blue-600">{totalPrescriptions}</p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="text-green-600" size={20} />
            <h4 className="font-medium text-gray-700">إجمالي قيم التحمل</h4>
          </div>
          <p className="text-2xl font-bold text-green-600">{totalBurden.toFixed(2)}</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="text-purple-600" size={20} />
            <h4 className="font-medium text-gray-700">المبلغ الفعلي</h4>
          </div>
          <p className="text-2xl font-bold text-purple-600">{actualAmount.toFixed(2)}</p>
        </div>

        <div className={`p-4 rounded-lg ${difference >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
          <div className="flex items-center gap-2 mb-2">
            <ArrowUpDown className={difference >= 0 ? 'text-emerald-600' : 'text-red-600'} size={20} />
            <h4 className="font-medium text-gray-700">الفرق</h4>
          </div>
          <p className={`text-2xl font-bold ${difference >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {Math.abs(difference).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};