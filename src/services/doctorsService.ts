import { collection, query, where, getDocs, addDoc, updateDoc, doc, limit, orderBy } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Doctor } from '../types';

export const doctorsService = {
  async getDoctorByMembership(membershipNumber: string): Promise<Doctor | null> {
    if (!membershipNumber) return null;

    try {
      const q = query(
        collection(db, 'doctors'),
        where('member_id', '==', membershipNumber.trim()),
        limit(1)
      );

      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;

      const doc = snapshot.docs[0];
      return {
        id: doc.id,
        membershipNumber: doc.data().member_id,
        name: doc.data().doctor_name
      };
    } catch (error) {
      console.error('Error getting doctor by membership:', error);
      throw new Error('فشل في جلب بيانات الدكتور');
    }
  },

  async getAllDoctors(): Promise<Doctor[]> {
    try {
      const q = query(
        collection(db, 'doctors'),
        orderBy('doctor_name')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        membershipNumber: doc.data().member_id,
        name: doc.data().doctor_name
      }));
    } catch (error) {
      console.error('Error getting all doctors:', error);
      throw new Error('فشل في جلب قائمة الأطباء');
    }
  },

  async checkMembershipExists(membershipNumber: string): Promise<boolean> {
    if (!membershipNumber) return false;
    try {
      const doctor = await this.getDoctorByMembership(membershipNumber.trim());
      return doctor !== null;
    } catch (error) {
      console.error('Error checking membership:', error);
      throw new Error('فشل في التحقق من رقم العضوية');
    }
  },

  async addDoctor(membershipNumber: string, name: string): Promise<Doctor> {
    try {
      const existingDoctor = await this.getDoctorByMembership(membershipNumber);
      if (existingDoctor) {
        await this.logDuplicateAttempt(membershipNumber);
        throw new Error('يوجد دكتور مسجل بنفس رقم العضوية');
      }

      const docRef = await addDoc(collection(db, 'doctors'), {
        member_id: membershipNumber.trim(),
        doctor_name: name.trim(),
        createdAt: new Date().toISOString()
      });

      return {
        id: docRef.id,
        membershipNumber,
        name: name.trim()
      };
    } catch (error) {
      console.error('Error adding doctor:', error);
      if (error instanceof Error) throw error;
      throw new Error('فشل في إضافة الدكتور');
    }
  },

  async getDoctorMonths(membershipNumber: string): Promise<string[]> {
    try {
      const q = query(
        collection(db, 'entries'),
        where('membershipNumber', '==', membershipNumber)
      );

      const snapshot = await getDocs(q);
      const months = new Set<string>();

      snapshot.docs.forEach(doc => {
        const date = new Date(doc.data().date);
        if (!isNaN(date.getTime())) {
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          months.add(monthKey);
        }
      });

      return Array.from(months).sort().reverse();
    } catch (error) {
      console.error('Error getting doctor months:', error);
      throw new Error('فشل في جلب الشهور المتاحة');
    }
  },

  async getDoctorMonthDetails(membershipNumber: string, month: string): Promise<{
    totalAmount: number;
    totalBurden: number;
    prescriptionsCount: number;
  }> {
    try {
      const [year, monthNum] = month.split('-').map(Number);
      const startDate = new Date(year, monthNum - 1, 1).toISOString();
      const endDate = new Date(year, monthNum, 0, 23, 59, 59, 999).toISOString();

      const q = query(
        collection(db, 'entries'),
        where('membershipNumber', '==', membershipNumber),
        where('date', '>=', startDate),
        where('date', '<=', endDate)
      );

      const snapshot = await getDocs(q);
      const entries = snapshot.docs.map(doc => ({
        totalAmount: Number(doc.data().totalAmount) || 0,
        burdenAmount: Number(doc.data().burdenAmount) || 0
      }));

      return {
        totalAmount: entries.reduce((sum, entry) => sum + entry.totalAmount, 0),
        totalBurden: entries.reduce((sum, entry) => sum + entry.burdenAmount, 0),
        prescriptionsCount: entries.length
      };
    } catch (error) {
      console.error('Error getting doctor month details:', error);
      throw new Error('فشل في جلب تفاصيل الشهر');
    }
  },

  async logDuplicateAttempt(membershipNumber: string): Promise<void> {
    try {
      await addDoc(collection(db, 'security_logs'), {
        type: 'duplicate_membership_attempt',
        membershipNumber: membershipNumber.trim(),
        timestamp: new Date().toISOString(),
        userId: auth.currentUser?.uid || 'anonymous'
      });
    } catch (error) {
      console.error('Error logging duplicate attempt:', error);
      // Don't throw here as this is a non-critical operation
    }
  }
};