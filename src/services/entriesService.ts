import { collection, addDoc, deleteDoc, doc, updateDoc, getDocs, query, where, writeBatch } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Entry } from '../types';

export const entriesService = {
  async addEntry(entry: Omit<Entry, 'id' | 'date'>): Promise<Entry> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('User must be logged in to add entries');
    }

    const docRef = await addDoc(collection(db, 'entries'), {
      ...entry,
      userId: currentUser.uid,
      date: new Date().toISOString()
    });

    return {
      id: docRef.id,
      ...entry,
      date: new Date().toISOString()
    };
  },

  async updateEntry(id: string, data: Partial<Omit<Entry, 'id'>>): Promise<void> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('User must be logged in to update entries');
    }

    await updateDoc(doc(db, 'entries', id), data);
  },

  async deleteEntry(id: string): Promise<void> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('User must be logged in to delete entries');
    }

    await deleteDoc(doc(db, 'entries', id));
  },

  async migrateExistingEntries(): Promise<void> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('User must be logged in to migrate entries');
    }

    // Get all entries that either have no userId or have a null userId
    const q = query(
      collection(db, 'entries'),
      where('userId', '==', null)
    );

    const snapshot = await getDocs(q);
    if (snapshot.empty) return;

    // Use batch write for better performance and atomicity
    const batch = writeBatch(db);
    
    snapshot.docs.forEach((doc) => {
      batch.update(doc.ref, {
        userId: currentUser.uid,
        updatedAt: new Date().toISOString()
      });
    });

    await batch.commit();
  },

  async getUserEntries(userId: string): Promise<Entry[]> {
    const q = query(
      collection(db, 'entries'),
      where('userId', '==', userId)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Entry[];
  }
};