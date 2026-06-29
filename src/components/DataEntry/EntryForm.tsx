import React, { useState } from 'react';
import { useDoctor } from '../../hooks/useDoctor';
import { DoctorModal } from '../doctors/DoctorModal';
import { calculateBurden } from '../../utils/calculations';
import { UserPlus, Loader2 } from 'lucide-react';
import { Entry } from '../../types';

interface EntryFormProps {
  onSubmit: (entry: Omit<Entry, 'id' | 'date'>) => void;
}

export const EntryForm: React.FC<EntryFormProps> = ({ onSubmit }) => {
  const [membershipNumber, setMembershipNumber] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const { doctor, loading, error, setDoctor } = useDoctor(membershipNumber);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor || !membershipNumber) return;

    const amount = parseFloat(totalAmount);
    if (isNaN(amount)) return;

    onSubmit({
      membershipNumber,
      doctorName: doctor.name,
      totalAmount: amount,
      burdenAmount: calculateBurden(amount)
    });

    setMembershipNumber('');
    setTotalAmount('');
  };

  const handleDoctorAdded = (doctorName: string) => {
    setDoctor({ id: '', membershipNumber, name: doctorName });
    setShowDoctorModal(false);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            رقم العضوية
          </label>
          <input
            type="text"
            value={membershipNumber}
            onChange={(e) => setMembershipNumber(e.target.value.trim())}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            اسم الدكتور
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={loading ? 'جاري البحث...' : doctor?.name || ''}
                className="w-full p-2 border rounded-md bg-gray-50"
                disabled
              />
              {loading && (
                <Loader2 className="absolute left-3 top-2.5 h-5 w-5 animate-spin text-gray-400" />
              )}
            </div>
            {membershipNumber && !doctor && !loading && (
              <button
                type="button"
                onClick={() => setShowDoctorModal(true)}
                className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                <UserPlus size={20} />
                <span>إضافة</span>
              </button>
            )}
          </div>
          {error && (
            <p className="mt-1 text-sm text-red-600">{error}</p>
          )}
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
          disabled={!doctor || loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          إضافة البيانات
        </button>
      </form>

      {showDoctorModal && (
        <DoctorModal
          membershipNumber={membershipNumber}
          onClose={() => setShowDoctorModal(false)}
          onSuccess={handleDoctorAdded}
        />
      )}
    </div>
  );
};
