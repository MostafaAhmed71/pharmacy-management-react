import React, { useState } from 'react';
import { X } from 'lucide-react';

interface EditActualAmountModalProps {
  date: string;
  currentAmount: number;
  totalBurden: number;
  onClose: () => void;
  onSuccess: (newAmount: number) => void;
  isUpdating: boolean;
}

export const EditActualAmountModal: React.FC<EditActualAmountModalProps> = ({
  currentAmount,
  onClose,
  onSuccess,
  isUpdating
}) => {
  const [amount, setAmount] = useState(currentAmount.toString());
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUpdating) return;

    const newAmount = parseFloat(amount);
    if (isNaN(newAmount)) {
      setError('يرجى إدخال رقم صحيح');
      return;
    }

    if (newAmount < 0) {
      setError('لا يمكن أن يكون المبلغ سالباً');
      return;
    }

    setError(null);
    try {
      await onSuccess(newAmount);
    } catch (error) {
      setError('حدث خطأ أثناء تحديث المبلغ الفعلي');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">تعديل المبلغ الفعلي</h2>
          <button 
            onClick={onClose}
            disabled={isUpdating}
            className="text-gray-500 hover:text-gray-700 disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              المبلغ الفعلي الجديد
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError(null);
              }}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              min="0"
              step="0.01"
              disabled={isUpdating}
            />
          </div>

          <button
            type="submit"
            disabled={isUpdating}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isUpdating ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </button>
        </form>
      </div>
    </div>
  );
};