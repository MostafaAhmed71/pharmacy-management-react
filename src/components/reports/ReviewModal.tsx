import React, { useState } from 'react';
import { X, Check, AlertCircle } from 'lucide-react';
import { Entry } from '../../types';

interface ReviewModalProps {
  entries: Entry[];
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ entries, onClose }) => {
  const [reviewedEntries, setReviewedEntries] = useState<Set<string>>(new Set());

  const toggleEntryReview = (entryId: string) => {
    const newReviewed = new Set(reviewedEntries);
    if (newReviewed.has(entryId)) {
      newReviewed.delete(entryId);
    } else {
      newReviewed.add(entryId);
    }
    setReviewedEntries(newReviewed);
  };

  const getProgressPercentage = () => {
    return Math.round((reviewedEntries.size / entries.length) * 100);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50" 
        onClick={onClose}
      />
      
      {/* Modal - positioned in the center of the screen */}
      <div 
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 
                  w-[95%] max-w-4xl max-h-[90vh] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-bold">مراجعة البيانات</h2>
            <p className="text-sm text-gray-600 mt-1">
              تمت مراجعة {reviewedEntries.size} من {entries.length} سجل
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 border-b bg-blue-50">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="text-blue-600" size={20} />
            <span className="font-medium">تقدم المراجعة</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    تمت المراجعة
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    رقم العضوية
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    اسم الدكتور
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المبلغ الإجمالي
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    قيمة التحمل
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {entries.map((entry) => (
                  <tr 
                    key={entry.id}
                    className={`hover:bg-gray-50 ${reviewedEntries.has(entry.id) ? 'bg-green-50' : ''}`}
                    onClick={() => toggleEntryReview(entry.id)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex justify-center">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer
                          ${reviewedEntries.has(entry.id) 
                            ? 'border-green-500 bg-green-500 text-white' 
                            : 'border-gray-300'}`}
                        >
                          {reviewedEntries.has(entry.id) && <Check size={16} />}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.membershipNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.doctorName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.totalAmount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.burdenAmount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};