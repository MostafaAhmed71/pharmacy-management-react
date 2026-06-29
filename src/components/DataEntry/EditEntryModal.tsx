import React, { useState } from 'react';
import { Entry } from '../../types';
import { calculateBurden } from '../../utils/calculations';
import { X } from 'lucide-react';

interface EditEntryModalProps {
  entry: Entry;
  onClose: () => void;
  onSave: (id: string, data: Partial<Entry>) => Promise<void>;
}

export const EditEntryModal: React.FC<EditEntryModalProps> = ({
  entry,
  onClose,
  onSave
}) => {
  const [totalAmount, setTotalAmount] = useState(entry.totalAmount.toString());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const amount = parseFloat(totalAmount);
    if (isNaN(amount)) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await onSave(entry.id, {
        totalAmount: amount,
        burdenAmount: calculateBurden(amount)
      });
      onClose();
    } catch (err) {
      setError('حدث خطأ أثناء حفظ التعديلات');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">تعديل البيانات</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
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
              رقم العضوية
            </label>
            <input
              type="text"
              value={entry.membershipNumber}
              disabled
              className="w-full p-2 border rounded-md bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              اسم الدكتور
            </label>
            <input
              type="text"
              value={entry.doctorName}
              disabled
              className="w-full p-2 border rounded-md bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              إجمالي المبلغ
            </label>
            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
              min="0"
              step="0.01"
            />
          </div>

          {totalAmount && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                قيمة التحمل (محسوبة تلقائياً)
              </label>
              <div className="w-full p-2 border rounded-md bg-gray-50">
                {calculateBurden(parseFloat(totalAmount) || 0).toFixed(2)}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {isSubmitting ? 'جاري الحفظ...' : 'حفظ التعديلات'}
          </button>
        </form>
      </div>
    </div>
  );
};