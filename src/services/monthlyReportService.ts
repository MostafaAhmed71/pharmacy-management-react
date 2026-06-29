import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Entry, DayStatus } from '../types';

export const monthlyReportService = {
  async getMonthlyEntries(startOfMonth: Date, endOfMonth: Date): Promise<Entry[]> {
    try {
      const q = query(
        collection(db, 'entries'),
        where('date', '>=', startOfMonth.toISOString()),
        where('date', '<=', endOfMonth.toISOString())
      );

      const entriesSnapshot = await getDocs(q);
      return entriesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Entry[];
    } catch (error) {
      console.error('Error fetching monthly entries:', error);
      return [];
    }
  },

  async getMonthlyDayStatuses(startOfMonth: Date, endOfMonth: Date): Promise<DayStatus[]> {
    try {
      const q = query(
        collection(db, 'dayStatus'),
        where('date', '>=', startOfMonth.toISOString().split('T')[0]),
        where('date', '<=', endOfMonth.toISOString().split('T')[0])
      );

      const statusesSnapshot = await getDocs(q);
      return statusesSnapshot.docs.map(doc => ({
        ...doc.data()
      })) as DayStatus[];
    } catch (error) {
      console.error('Error fetching day statuses:', error);
      return [];
    }
  }
};