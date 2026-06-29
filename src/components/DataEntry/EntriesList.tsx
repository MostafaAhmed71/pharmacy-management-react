import React, { useState } from 'react';
import { Entry } from '../../types';
import { Trash2, Edit } from 'lucide-react';
import { EditEntryModal } from './EditEntryModal';

interface EntriesListProps {
  entries: Entry[];
  onDelete: (id: string) => Promise<void>;
  onEdit: (id: string, data: Partial<Entry>) => Promise<void>;
}

export const EntriesList: React.FC<EntriesListProps> = ({ entries, onDelete, onEdit }) => {
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا السجل؟')) return;
    
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-4">البيانات المدخلة</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4 border-b">رقم العضوية</th>
              <th className="py-2 px-4 border-b">اسم الدكتور</th>
              <th className="py-2 px-4 border-b">المبلغ الإجمالي</th>
              <th className="py-2 px-4 border-b">قيمة التحمل</th>
              <th className="py-2 px-4 border-b">التاريخ</th>
              <th className="py-2 px-4 border-b">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b text-center">{entry.membershipNumber}</td>
                <td className="py-2 px-4 border-b text-center">{entry.doctorName}</td>
                <td className="py-2 px-4 border-b text-center">{entry.totalAmount}</td>
                <td className="py-2 px-4 border-b text-center">{entry.burdenAmount.toFixed(2)}</td>
                <td className="py-2 px-4 border-b text-center">
                  {new Date(entry.date).toLocaleDateString('ar-EG')}
                </td>
                <td className="py-2 px-4 border-b text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => setEditingEntry(entry)}
                      className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
                      disabled={!!deletingId}
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50"
                      disabled={deletingId === entry.id}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingEntry && (
        <EditEntryModal
          entry={editingEntry}
          onClose={() => setEditingEntry(null)}
          onSave={onEdit}
        />
      )}
    </div>
  );
};