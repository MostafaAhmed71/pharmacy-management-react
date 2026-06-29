import React from 'react';
import { Edit, Trash2 } from 'lucide-react';

interface EntryActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export const EntryActions: React.FC<EntryActionsProps> = ({ onEdit, onDelete }) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={onEdit}
        className="text-blue-600 hover:text-blue-800 p-1"
        title="تعديل"
      >
        <Edit size={18} />
      </button>
      <button
        onClick={onDelete}
        className="text-red-600 hover:text-red-800 p-1"
        title="حذف"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};