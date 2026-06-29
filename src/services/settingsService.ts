import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface SystemSettings {
  openingTime: string; // Format: "HH:mm"
  closingTime: string; // Format: "HH:mm"
  updatedAt: string;
}

const SETTINGS_DOC_ID = 'system_settings';

export const settingsService = {
  async getSettings(): Promise<SystemSettings | null> {
    try {
      const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return docSnap.data() as SystemSettings;
      }

      // إذا لم تكن الإعدادات موجودة، قم بإنشائها مع القيم الافتراضية
      const defaultSettings: SystemSettings = {
        openingTime: "08:00",
        closingTime: "15:00",
        updatedAt: new Date().toISOString()
      };

      await setDoc(docRef, defaultSettings);
      return defaultSettings;
    } catch (error) {
      console.error('Error getting settings:', error);
      return null;
    }
  },

  async updateSettings(settings: Partial<SystemSettings>): Promise<void> {
    try {
      const docRef = doc(db, 'settings', SETTINGS_DOC_ID);
      await setDoc(docRef, {
        ...settings,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (error) {
      console.error('Error updating settings:', error);
      throw new Error('Failed to update settings');
    }
  }
};