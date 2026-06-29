import { collection, query, where, getDocs, updateDoc, doc, addDoc, DocumentData } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface DayCloseData {
  actualAmount: number;
  totalBurden: number;
  difference: number;
}

export const dayStatusService = {
  async isDayClosed(date: string): Promise<boolean> {
    try {
      const q = query(
        collection(db, 'dayStatus'),
        where('date', '==', date),
        where('status', '==', 'closed')
      );

      const snapshot = await getDocs(q);
      return !snapshot.empty;
    } catch (error) {
      console.error('Error checking day status:', error);
      return false;
    }
  },

  async getDayStatus(date: string): Promise<DocumentData | null> {
    try {
      const q = query(
        collection(db, 'dayStatus'),
        where('date', '==', date)
      );

      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      
      const doc = snapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      };
    } catch (error) {
      console.error('Error getting day status:', error);
      throw new Error('Failed to get day status');
    }
  },

  async closeDay(date: string, data: DayCloseData): Promise<void> {
    try {
      const existingStatus = await this.getDayStatus(date);
      
      if (existingStatus) {
        const docRef = doc(db, 'dayStatus', existingStatus.id);
        await updateDoc(docRef, {
          status: 'closed',
          closedAt: new Date().toISOString(),
          ...data
        });
      } else {
        await addDoc(collection(db, 'dayStatus'), {
          date,
          status: 'closed',
          closedAt: new Date().toISOString(),
          ...data
        });
      }
    } catch (error) {
      console.error('Error closing day:', error);
      throw new Error('Failed to close day');
    }
  },

  async reopenDay(date: string): Promise<void> {
    try {
      const status = await this.getDayStatus(date);
      if (!status) {
        throw new Error('Day status not found');
      }

      const docRef = doc(db, 'dayStatus', status.id);
      await updateDoc(docRef, { 
        status: 'open',
        reopenedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error reopening day:', error);
      throw new Error('Failed to reopen day');
    }
  },

  async updateActualAmount(date: string, data: DayCloseData): Promise<void> {
    try {
      const status = await this.getDayStatus(date);
      if (!status) {
        // If status doesn't exist, create a new one
        await addDoc(collection(db, 'dayStatus'), {
          date,
          status: 'open',
          actualAmount: data.actualAmount,
          totalBurden: data.totalBurden,
          difference: data.difference,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        return;
      }

      const docRef = doc(db, 'dayStatus', status.id);
      await updateDoc(docRef, {
        actualAmount: data.actualAmount,
        totalBurden: data.totalBurden,
        difference: data.difference,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error updating actual amount:', error);
      throw new Error('Failed to update actual amount');
    }
  }
};