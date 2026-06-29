import { collection, doc, setDoc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

interface ReviewStatus {
  entryId: string;
  reviewedAt: string;
  reviewedBy: string;
}

export const reviewService = {
  async updateReviewStatus(entryId: string, isReviewed: boolean): Promise<void> {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('يجب تسجيل الدخول لتحديث حالة المراجعة');

    const reviewRef = doc(db, 'reviews', entryId);
    
    if (isReviewed) {
      await setDoc(reviewRef, {
        entryId,
        reviewedAt: new Date().toISOString(),
        reviewedBy: currentUser.uid
      });
    } else {
      await setDoc(reviewRef, {
        entryId,
        reviewedAt: null,
        reviewedBy: null
      });
    }
  },

  subscribeToReviews(date: string, callback: (reviews: ReviewStatus[]) => void) {
    const currentUser = auth.currentUser;
    if (!currentUser) return () => {};

    const q = query(
      collection(db, 'reviews'),
      where('reviewedAt', '>=', `${date}T00:00:00`),
      where('reviewedAt', '<=', `${date}T23:59:59`)
    );

    return onSnapshot(q, (snapshot) => {
      const reviews = snapshot.docs.map(doc => ({
        ...doc.data()
      })) as ReviewStatus[];
      
      callback(reviews);
    });
  }
};