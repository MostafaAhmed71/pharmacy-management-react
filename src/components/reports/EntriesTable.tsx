import React from 'react';
import { Entry } from '../../types';
import { EntryActions } from './EntryActions';

interface EntriesTableProps {
  entries: Entry[];
  onEdit?: (entry: Entry) => void;
  onDelete?: (entry: Entry) => void;
  showActions?: boolean;
}

export const EntriesTable: React.FC<EntriesTableProps> = ({ 
  entries,
  onEdit,
  onDelete,
  showActions = false
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
              #
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
              رقم العضوية
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
              اسم الدكتور
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
              المبلغ الإجمالي
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
              قيمة التحمل
            </th>
            {showActions && (
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                الإجراءات
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {entries.map((entry, index) => (
            <tr key={entry.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-center">
                {index + 1}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{entry.membershipNumber}</td>
              <td className="px-6 py-4 whitespace-nowrap">{entry.doctorName}</td>
              <td className="px-6 py-4 whitespace-nowrap">{entry.totalAmount}</td>
              <td className="px-6 py-4 whitespace-nowrap">{entry.burdenAmount.toFixed(2)}</td>
              {showActions && onEdit && onDelete && (
                <td className="px-6 py-4 whitespace-nowrap">
                  <EntryActions
                    onEdit={() => onEdit(entry)}
                    onDelete={() => onDelete(entry)}
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};