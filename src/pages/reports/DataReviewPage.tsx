import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, AlertCircle, ArrowRight } from 'lucide-react';
import { Entry } from '../../types';
import { reviewService } from '../../services/reviewService';
import { toast } from '../../components/ui/Toast';

export const DataReviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [reviewedEntries, setReviewedEntries] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    if (location.state?.entries) {
      setEntries(location.state.entries);
    }
  }, [location.state]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const unsubscribe = reviewService.subscribeToReviews(today, (reviews) => {
      const reviewedIds = new Set(reviews.map(review => review.entryId));
      setReviewedEntries(reviewedIds);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const toggleEntryReview = async (entryId: string) => {
    try {
      const isCurrentlyReviewed = reviewedEntries.has(entryId);
      await reviewService.updateReviewStatus(entryId, !isCurrentlyReviewed);
      
      // التحديث سيتم تلقائياً من خلال المُراقب (subscription)
    } catch (error) {
      console.error('Error updating review status:', error);
      toast.error('حدث خطأ أثناء تحديث حالة المراجعة');
    }
  };

  const getProgressPercentage = () => {
    if (entries.length === 0) return 0;
    return Math.round((reviewedEntries.size / entries.length) * 100);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">مراجعة البيانات</h1>
          <p className="text-gray-600">
            تمت مراجعة {reviewedEntries.size} من {entries.length} سجل
          </p>
        </div>
        <button
          onClick={handleGoBack}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <ArrowRight size={20} />
          <span>العودة للتقرير</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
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

        <div className="overflow-x-auto p-6">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  #
                </th>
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
              {entries.map((entry, index) => (
                <tr 
                  key={entry.id}
                  className={`hover:bg-gray-50 ${reviewedEntries.has(entry.id) ? 'bg-green-50' : ''}`}
                  onClick={() => toggleEntryReview(entry.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    {index + 1}
                  </td>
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
  );
};