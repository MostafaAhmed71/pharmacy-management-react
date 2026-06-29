import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Entry } from '../types';

export const useEntries = () => {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    // Get today's date at start of day
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Query only today's entries
    const q = query(
      collection(db, 'entries'),
      where('date', '>=', today.toISOString()),
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const entriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Entry[];
      setEntries(entriesData);
    });

    return () => unsubscribe();
  }, []);

  return entries;
};