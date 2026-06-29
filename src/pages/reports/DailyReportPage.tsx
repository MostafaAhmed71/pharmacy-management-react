import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Entry } from '../../types';
import { dayStatusService } from '../../services/dayStatusService';
import { toast } from '../../components/ui/Toast';
import { DailyStats } from '../../components/reports/DailyStats';
import { DayClosingStats } from '../../components/reports/DayClosingStats';
import { DayStatusActions } from '../../components/reports/DayStatusActions';
import { EntriesTable } from '../../components/reports/EntriesTable';
import { useEntries } from '../../hooks/useEntries';
import { SearchBar } from '../../components/reports/SearchBar';
import { ClipboardCheck } from 'lucide-react';

export const DailyReportPage = () => {
  const navigate = useNavigate();
  const entries = useEntries();
  const [searchTerm, setSearchTerm] = useState('');
  const [totalBurden, setTotalBurden] = useState(0);
  const [actualAmount, setActualAmount] = useState('');
  const [difference, setDifference] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isDayClosed, setIsDayClosed] = useState(false);
  const [showClosingStats, setShowClosingStats] = useState(false);
  const [dayStatus, setDayStatus] = useState<{ actualAmount: number } | null>(null);

  useEffect(() => {
    checkDayStatus();
    calculateTotals(entries);
  }, [entries]);

  const checkDayStatus = async () => {
    const today = new Date().toISOString().split('T')[0];
    const status = await dayStatusService.getDayStatus(today);
    
    setIsDayClosed(status !== null);
    setShowClosingStats(status !== null);
    setDayStatus(status);
    
    if (status) {
      setActualAmount(status.actualAmount.toString());
      calculateDifference(totalBurden, status.actualAmount);
    }
  };

  const calculateTotals = (entries: Entry[]) => {
    const total = entries.reduce((sum, entry) => sum + entry.burdenAmount, 0);
    setTotalBurden(total);
    calculateDifference(total, parseFloat(actualAmount) || 0);
  };

  const calculateDifference = (total: number, actual: number): void => {
    setDifference(actual - total);
  };

  const handleActualAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setActualAmount(value);
    calculateDifference(totalBurden, parseFloat(value) || 0);
  };

  const handleCloseDay = async () => {
    if (!actualAmount.trim()) {
      toast.error('يجب إدخال المبلغ الفعلي قبل إغلاق اليوم');
      return;
    }

    try {
      setIsLoading(true);
      const today = new Date().toISOString().split('T')[0];
      const actualAmountNum = parseFloat(actualAmount);
      
      await dayStatusService.closeDay(today, {
        actualAmount: actualAmountNum,
        totalBurden,
        difference: actualAmountNum - totalBurden
      });
      
      setIsDayClosed(true);
      setShowClosingStats(true);
      setDayStatus({ actualAmount: actualAmountNum });
      toast.success('تم إغلاق اليوم بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء إغلاق اليوم');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReopenDay = async () => {
    if (!window.confirm('هل أنت متأكد من إعادة فتح اليوم؟')) {
      return;
    }

    try {
      setIsLoading(true);
      const today = new Date().toISOString().split('T')[0];
      await dayStatusService.reopenDay(today);
      
      setIsDayClosed(false);
      setShowClosingStats(false);
      setActualAmount('');
      setDayStatus(null);
      toast.success('تم إعادة فتح اليوم بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء إعادة فتح اليوم');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReviewData = () => {
    navigate('/dashboard/review-data', { state: { entries } });
  };

  const filteredEntries = entries.filter((entry) =>
    entry.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.membershipNumber.includes(searchTerm)
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">التقرير اليومي</h1>
        <div className="flex gap-3">
          <button
            onClick={handleReviewData}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <ClipboardCheck size={20} />
            <span>مراجعة البيانات</span>
          </button>
          <DayStatusActions
            isDayClosed={isDayClosed}
            isLoading={isLoading}
            onClose={handleCloseDay}
            onReopen={handleReopenDay}
            actualAmountEntered={!!actualAmount.trim()}
          />
        </div>
      </div>

      {showClosingStats && dayStatus && (
        <DayClosingStats
          totalPrescriptions={entries.length}
          totalBurden={totalBurden}
          actualAmount={dayStatus.actualAmount}
          difference={difference}
        />
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <DailyStats
          totalBurden={totalBurden}
          actualAmount={actualAmount}
          difference={difference}
          isDayClosed={isDayClosed}
          onActualAmountChange={handleActualAmountChange}
        />

        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        
        <EntriesTable entries={filteredEntries} />
      </div>
    </div>
  );
};