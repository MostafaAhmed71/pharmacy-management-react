import React from 'react';
import { EntryForm } from '../components/DataEntry/EntryForm';
import { EntriesList } from '../components/DataEntry/EntriesList';
import { DayClosedAlert } from '../components/DataEntry/DayClosedAlert';
import { useEntries } from '../hooks/useEntries';
import { useDayStatus } from '../hooks/useDayStatus';
import { entriesService } from '../services/entriesService';
import { Entry } from '../types';
import { toast } from '../components/ui/Toast';

export const DataEntryPage = () => {
  const entries = useEntries();
  const isDayClosed = useDayStatus();

  const handleSubmit = async (entry: Omit<Entry, 'id' | 'date'>) => {
    try {
      await entriesService.addEntry(entry);
      toast.success('تم إضافة البيانات بنجاح');
    } catch (error) {
      console.error('Error adding entry:', error);
      toast.error('حدث خطأ أثناء إضافة البيانات');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await entriesService.deleteEntry(id);
      toast.success('تم حذف البيانات بنجاح');
    } catch (error) {
      console.error('Error deleting entry:', error);
      toast.error('حدث خطأ أثناء حذف البيانات');
    }
  };

  const handleEdit = async (id: string, data: Partial<Entry>) => {
    try {
      await entriesService.updateEntry(id, data);
      toast.success('تم تحديث البيانات بنجاح');
    } catch (error) {
      console.error('Error updating entry:', error);
      toast.error('حدث خطأ أثناء تحديث البيانات');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">إدخال البيانات</h1>
      
      {isDayClosed ? (
        <DayClosedAlert />
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <EntryForm onSubmit={handleSubmit} />
          <EntriesList
            entries={entries}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </div>
      )}
    </div>
  );
};
