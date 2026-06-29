import React, { useState } from 'react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { X, Edit2 } from 'lucide-react';
import { Entry } from '../../types';
import { DayStats } from './DayStats';
import { SearchBar } from './SearchBar';
import { EntriesTable } from './EntriesTable';
import { EditEntryModal } from '../DataEntry/EditEntryModal';
import { EditActualAmountModal } from './EditActualAmountModal';
import { toast } from '../ui/Toast';
import { entriesService } from '../../services/entriesService';
import { dayStatusService } from '../../services/dayStatusService';

interface DayDetailsModalProps {
  date: string;
  entries: Entry[];
  onClose: () => void;
  totalBurden: number;
  actualAmount: number;
  difference: number;
  onEntriesChange: () => void;
}

export const DayDetailsModal: React.FC<DayDetailsModalProps> = ({
  date,
  entries,
  onClose,
  totalBurden,
  actualAmount,
  difference,
  onEntriesChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);
  const [showEditActualAmount, setShowEditActualAmount] = useState(false);
  const [localActualAmount, setLocalActualAmount] = useState(actualAmount);
  const [localDifference, setLocalDifference] = useState(difference);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleEdit = async (entry: Entry) => {
    setEditingEntry(entry);
  };

  const handleDelete = async (entry: Entry) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا السجل؟')) return;

    try {
      await entriesService.deleteEntry(entry.id);
      toast.success('تم حذف السجل بنجاح');
      onEntriesChange();
    } catch (error) {
      toast.error('حدث خطأ أثناء حذف السجل');
    }
  };

  const handleEditSave = async (id: string, data: Partial<Entry>) => {
    try {
      await entriesService.updateEntry(id, data);
      toast.success('تم تحديث السجل بنجاح');
      onEntriesChange();
    } catch (error) {
      toast.error('حدث خطأ أثناء تحديث السجل');
      throw error;
    }
  };

  const handleActualAmountUpdate = async (newAmount: number) => {
    if (isUpdating) return;
    
    setIsUpdating(true);
    try {
      const newDifference = newAmount - totalBurden;
      
      await dayStatusService.updateActualAmount(date, {
        actualAmount: newAmount,
        totalBurden,
        difference: newDifference
      });

      setLocalActualAmount(newAmount);
      setLocalDifference(newDifference);
      setShowEditActualAmount(false);
      
      toast.success('تم تحديث المبلغ الفعلي بنجاح');
      onEntriesChange();
    } catch (error) {
      console.error('Error updating actual amount:', error);
      toast.error('حدث خطأ أثناء تحديث المبلغ الفعلي');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredEntries = entries.filter((entry) =>
    entry.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.membershipNumber.includes(searchTerm)
  );

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed inset-x-4 top-[5%] bottom-[5%] md:inset-x-auto md:left-[50%] md:translate-x-[-50%] md:w-full md:max-w-4xl bg-white rounded-lg shadow-xl z-50 overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">
            تفاصيل يوم {format(new Date(date), 'dd MMMM yyyy', { locale: ar })}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="flex justify-between items-start mb-6">
            <DayStats
              totalBurden={totalBurden}
              actualAmount={localActualAmount}
              difference={localDifference}
            />
            <button
              onClick={() => setShowEditActualAmount(true)}
              disabled={isUpdating}
              className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Edit2 size={18} />
              <span>{isUpdating ? 'جاري التحديث...' : 'تعديل المبلغ الفعلي'}</span>
            </button>
          </div>

          <SearchBar value={searchTerm} onChange={setSearchTerm} />

          <EntriesTable
            entries={filteredEntries}
            onEdit={handleEdit}
            onDelete={handleDelete}
            showActions={true}
          />
        </div>
      </div>

      {showEditActualAmount && (
        <EditActualAmountModal
          date={date}
          currentAmount={localActualAmount}
          totalBurden={totalBurden}
          onClose={() => setShowEditActualAmount(false)}
          onSuccess={handleActualAmountUpdate}
          isUpdating={isUpdating}
        />
      )}

      {editingEntry && (
        <EditEntryModal
          entry={editingEntry}
          onClose={() => setEditingEntry(null)}
          onSave={handleEditSave}
        />
      )}
    </>
  );
};