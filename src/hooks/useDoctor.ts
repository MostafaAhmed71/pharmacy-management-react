import { useState, useEffect } from 'react';
import { doctorsService } from '../services/doctorsService';
import { Doctor } from '../types';

export const useDoctor = (membershipNumber: string) => {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      if (!membershipNumber) {
        setDoctor(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const doctorData = await doctorsService.getDoctorByMembership(membershipNumber);
        setDoctor(doctorData);
      } catch (err) {
        setError('حدث خطأ في جلب بيانات الدكتور');
        console.error('Error fetching doctor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [membershipNumber]);

  return { doctor, loading, error, setDoctor };
};