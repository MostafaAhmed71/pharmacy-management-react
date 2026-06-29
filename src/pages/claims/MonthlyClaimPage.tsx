import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, updateDoc, doc, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Entry } from '../../types';
import { FileText, Lock, Calendar } from 'lucide-react';
import { toast } from '../../components/ui/Toast';

interface MonthlyClaimStatus {
  id: string;
  month: string;
  status: 'open' | 'closed';
  totalBurden: number;
  closedAt?: string;
}

export const MonthlyClaimPage = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [totalBurden, setTotalBurden] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [claimStatus, setClaimStatus] = useState<MonthlyClaimStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadMonthlyData();
  }, [selectedMonth]);

  const loadMonthlyData = async () => {
    try {
      setIsLoading(true);
      const [year, month] = selectedMonth.split('-').map(Number);
      const startOfMonth = new Date(year, month - 1, 1);
      const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

      // Load entries
      const entriesQuery = query(
        collection(db, 'entries'),
        where('date', '>=', startOfMonth.toISOString()),
        where('date', '<=', endOfMonth.toISOString())
      );
      
      const entriesSnapshot = await getDocs(entriesQuery);
      const monthlyEntries = entriesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Entry[];

      setEntries(monthlyEntries);

      // Calculate total burden
      const total = monthlyEntries.reduce((sum, entry) => sum + entry.burdenAmount, 0);
      setTotalBurden(total);

      // Load claim status
      const statusQuery = query(
        collection(db, 'monthlyClaimStatus'),
        where('month', '==', selectedMonth)
      );
      
      const statusSnapshot = await getDocs(statusQuery);
      if (!statusSnapshot.empty) {
        const statusDoc = statusSnapshot.docs[0];
        setClaimStatus({
          id: statusDoc.id,
          ...statusDoc.data()
        } as MonthlyClaimStatus);
      } else {
        setClaimStatus(null);
      }
    } catch (error) {
      console.error('Error loading monthly data:', error);
      toast.error('حدث خطأ في تحميل البيانات');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseClaim = async () => {
    if (!window.confirm('هل أنت متأكد من إغلاق المطالبة الشهرية؟')) return;

    try {
      setIsLoading(true);

      if (claimStatus) {
        // Update existing claim
        const claimRef = doc(db, 'monthlyClaimStatus', claimStatus.id);
        await updateDoc(claimRef, {
          status: 'closed',
          totalBurden,
          closedAt: new Date().toISOString()
        });
      } else {
        // Create new claim
        await addDoc(collection(db, 'monthlyClaimStatus'), {
          month: selectedMonth,
          status: 'closed',
          totalBurden,
          closedAt: new Date().toISOString()
        });
      }

      toast.success('تم إغلاق المطالبة الشهرية بنجاح');
      await loadMonthlyData();
    } catch (error) {
      console.error('Error closing monthly claim:', error);
      toast.error('حدث خطأ في إغلاق المطالبة الشهرية');
    } finally {
      setIsLoading(false);
    }
  };

  const getMonthOptions = () => {
    const options = [];
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    // Add previous months from the current year
    for (let month = 0; month <= currentMonth; month++) {
      options.push({
        value: `${currentYear}-${String(month + 1).padStart(2, '0')}`,
        label: new Date(currentYear, month, 1).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long' })
      });
    }

    // Add months from previous year
    const lastYear = currentYear - 1;
    for (let month = 11; month >= 0; month--) {
      options.push({
        value: `${lastYear}-${String(month + 1).padStart(2, '0')}`,
        label: new Date(lastYear, month, 1).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long' })
      });
    }

    return options;
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="text-blue-600" size={24} />
          <h1 className="text-2xl font-bold">المطالبة الشهرية</h1>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {getMonthOptions().map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            onClick={handleCloseClaim}
            disabled={isLoading || (claimStatus?.status === 'closed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              claimStatus?.status === 'closed'
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            <Lock size={20} />
            {isLoading ? 'جاري المعالجة...' : 'إغلاق المطالبة'}
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" size={24} />
              <div>
                <h3 className="font-semibold">إجمالي قيمة التحمل</h3>
                <p className="text-2xl font-bold text-blue-600">{totalBurden.toFixed(2)}</p>
              </div>
            </div>
            {claimStatus?.status === 'closed' && (
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                تم إغلاق المطالبة
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التاريخ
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
                <tr key={entry.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(entry.date).toLocaleDateString('ar-EG')}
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