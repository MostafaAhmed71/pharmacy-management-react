import React, { useState, useEffect } from 'react';
import { X, ChevronRight, Calendar } from 'lucide-react';
import { Doctor } from '../../types';
import { doctorsService } from '../../services/doctorsService';
import { DoctorMonthDetails } from './DoctorMonthDetails';

interface DoctorMonthlyDetailsProps {
  doctor: Doctor;
  onBack: () => void;
  onClose: () => void;
}

export const DoctorMonthlyDetails: React.FC<DoctorMonthlyDetailsProps> = ({
  doctor,
  onBack,
  onClose
}) => {
  const [months, setMonths] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMonths();
  }, [doctor.id]);

  const loadMonths = async () => {
    try {
      setLoading(true);
      const doctorMonths = await doctorsService.getDoctorMonths(doctor.membershipNumber);
      setMonths(doctorMonths);
    } catch (err) {
      setError('حدث خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  if (selectedMonth) {
    return (
      <DoctorMonthDetails
        doctor={doctor}
        month={selectedMonth}
        onBack={() => setSelectedMonth(null)}
        onClose={onClose}
      />
    );
  }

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
              <p className="text-sm text-gray-600">رقم العضوية: {doctor.membershipNumber}</p>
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
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <span className="font-semibold">
                    {new Date(month).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long' })}
                  </span>
                  <Calendar className="text-blue-600" size={20} />
                </button>
              ))}

              {months.length === 0 && (
                <div className="col-span-full text-center text-gray-500 py-8">
                  لا توجد بيانات متاحة
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};