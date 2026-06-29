import { Entry, DayStatus } from '../types';

export const calculateMonthlyTotals = (entries: Entry[], dayStatuses: DayStatus[]) => {
  // تجميع الإدخالات حسب اليوم
  const entriesByDay = entries.reduce((acc, entry) => {
    const day = entry.date.split('T')[0];
    if (!acc[day]) {
      acc[day] = [];
    }
    acc[day].push(entry);
    return acc;
  }, {} as Record<string, Entry[]>);

  let totalBurden = 0;
  let totalActualAmount = 0;

  // حساب المجاميع لكل يوم
  Object.entries(entriesByDay).forEach(([day, dayEntries]) => {
    // حساب إجمالي قيمة التحمل لهذا اليوم
    const dayTotalBurden = dayEntries.reduce((sum, entry) => sum + entry.burdenAmount, 0);
    totalBurden += dayTotalBurden;

    // البحث عن حالة اليوم في dayStatuses
    const dayStatus = dayStatuses.find(status => status.date === day);
    if (dayStatus?.status === 'closed') {
      totalActualAmount += dayStatus.actualAmount;
    }
  });

  // حساب الفرق الإجمالي
  const difference = totalActualAmount - totalBurden;

  return {
    totalBurden,
    totalActualAmount,
    difference
  };
};

export const calculateDayTotals = (
  selectedDate: string | null,
  selectedEntries: Entry[],
  dayStatuses: DayStatus[]
) => {
  if (!selectedDate) return { totalBurden: 0, actualAmount: 0, difference: 0 };

  // حساب إجمالي قيمة التحمل لليوم المحدد
  const totalBurden = selectedEntries.reduce((sum, entry) => sum + entry.burdenAmount, 0);
  
  // البحث عن حالة اليوم المحدد
  const dayStatus = dayStatuses.find(status => status.date === selectedDate);
  const actualAmount = dayStatus?.actualAmount || 0;
  
  // حساب الفرق
  const difference = actualAmount - totalBurden;

  return { totalBurden, actualAmount, difference };
};