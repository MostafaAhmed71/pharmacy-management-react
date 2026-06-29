import React, { useState, useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';
import { Doctor } from '../../types';
import { doctorsService } from '../../services/doctorsService';

interface DoctorMonthDetailsProps {
  doctor: Doctor;
  month: string;
  onBack: () => void;
  onClose: () => void;
}

export const DoctorMonthDetails: React.FC<DoctorMonthDetailsProps> = ({
  doctor,
  month,
  onBack,
  onClose
}) => {
  const [details, setDetails] = useState<{
    totalAmount: number;
    totalBurden: number;
    prescriptionsCount: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDetails();
  }, [doctor.id, month]);

  const loadDetails = async () => {
    try {
      setLoading(true);
      const monthlyDetails = await doctorsService.getDoctorMonthDetails(
        doctor.membershipNumber,
        month
      );
      setDetails(monthlyDetails);
    } catch (err) {
      setError('حدث خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="text-gray-500 hover:text-gray-700"
            >
              <ChevronRight size={24} />
            </button>
            <div>
              <h2 className="text-xl font-bold">{doctor.name}</h2>
              <p className="text-sm text-gray-600">
                {new Date(month).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-48">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : details ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-sm font-medium text-gray-600 mb-1">عدد الروشتات</h3>
                <p className="text-2xl font-bold text-blue-600">{details.prescriptionsCount}</p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-sm font-medium text-gray-600 mb-1">إجمالي المبالغ</h3>
                <p className="text-2xl font-bold text-green-600">{details.totalAmount.toFixed(2)}</p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-sm font-medium text-gray-600 mb-1">إجمالي التحمل</h3>
                <p className="text-2xl font-bold text-purple-600">{details.totalBurden.toFixed(2)}</p>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              لا توجد بيانات متاحة
            </div>
          )}
        </div>
      </div>
    </div>
  );
};