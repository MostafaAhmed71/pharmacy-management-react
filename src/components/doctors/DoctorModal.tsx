import React, { useState } from 'react';
import { doctorsService } from '../../services/doctorsService';
import { X } from 'lucide-react';

interface DoctorModalProps {
  membershipNumber: string;
  onClose: () => void;
  onSuccess: (doctorName: string) => void;
}

export const DoctorModal = ({ membershipNumber, onClose, onSuccess }: DoctorModalProps) => {
  const [doctorName, setDoctorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !doctorName.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const doctor = await doctorsService.addDoctor(membershipNumber, doctorName);
      onSuccess(doctor.name);
    } catch (err) {
      setError('حدث خطأ أثناء إضافة الدكتور');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">إضافة دكتور جديد</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            type="button"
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
              رقم العضوية
            </label>
            <input
              type="text"
              value={membershipNumber}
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
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !doctorName.trim()}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {isSubmitting ? 'جاري الإضافة...' : 'إضافة الدكتور'}
          </button>
        </form>
      </div>
    </div>
  );
};