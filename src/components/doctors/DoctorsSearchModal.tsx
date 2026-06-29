import React, { useState, useEffect } from 'react';
import { X, Search, Calendar } from 'lucide-react';
import { Doctor } from '../../types';
import { doctorsService } from '../../services/doctorsService';
import { DoctorMonthlyDetails } from './DoctorMonthlyDetails';

interface DoctorsSearchModalProps {
  onClose: () => void;
}

export const DoctorsSearchModal: React.FC<DoctorsSearchModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const allDoctors = await doctorsService.getAllDoctors();
      setDoctors(allDoctors);
    } catch (err) {
      setError('حدث خطأ في تحميل بيانات الأطباء');
    } finally {
      setLoading(false);
    }
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (doctor.membershipNumber && typeof doctor.membershipNumber === 'string' && 
     doctor.membershipNumber.includes(searchTerm))
  );

  if (selectedDoctor) {
    return (
      <DoctorMonthlyDetails
        doctor={selectedDoctor}
        onBack={() => setSelectedDoctor(null)}
        onClose={onClose}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">بحث عن الأطباء</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="relative mb-6">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث باسم الطبيب أو رقم العضوية..."
              className="w-full pr-10 pl-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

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
            <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
              {filteredDoctors.map((doctor) => (
                <button
                  key={doctor.id}
                  onClick={() => setSelectedDoctor(doctor)}
                  className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="text-right">
                    <h3 className="font-semibold">{doctor.name}</h3>
                    <p className="text-sm text-gray-600">رقم العضوية: {doctor.membershipNumber}</p>
                  </div>
                  <Calendar className="text-blue-600" size={20} />
                </button>
              ))}
              
              {filteredDoctors.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  لا توجد نتائج للبحث
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};