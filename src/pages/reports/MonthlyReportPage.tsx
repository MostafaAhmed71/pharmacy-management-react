import React, { useState, useEffect } from 'react';
import { Entry, DayStatus } from '../../types';
import { DayGrid } from '../../components/reports/DayGrid';
import { DayDetailsModal } from '../../components/reports/DayDetailsModal';
import { MonthlyStats } from '../../components/reports/MonthlyStats';
import { getDaysInMonth } from '../../utils/dateUtils';
import { calculateMonthlyTotals, calculateDayTotals } from '../../utils/monthlyCalculations';
import { monthlyReportService } from '../../services/monthlyReportService';
import { Calendar } from 'lucide-react';

export const MonthlyReportPage = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [dayStatuses, setDayStatuses] = useState<DayStatus[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedDayEntries, setSelectedDayEntries] = useState<Entry[]>([]);
  const [monthlyTotals, setMonthlyTotals] = useState({
    totalBurden: 0,
    totalActualAmount: 0,
    difference: 0
  });
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const loadMonthlyData = async () => {
    try {
      const [year, month] = selectedMonth.split('-').map(Number);
      const startOfMonth = new Date(year, month - 1, 1);
      const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

      const [monthlyEntries, monthlyStatuses] = await Promise.all([
        monthlyReportService.getMonthlyEntries(startOfMonth, endOfMonth),
        monthlyReportService.getMonthlyDayStatuses(startOfMonth, endOfMonth)
      ]);

      setEntries(monthlyEntries);
      setDayStatuses(monthlyStatuses);
      setMonthlyTotals(calculateMonthlyTotals(monthlyEntries, monthlyStatuses));
    } catch (error) {
      console.error('Error loading monthly data:', error);
    }
  };

  useEffect(() => {
    loadMonthlyData();
  }, [selectedMonth]);

  useEffect(() => {
    if (selectedDate && entries.length > 0) {
      const startOfDay = new Date(selectedDate);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(selectedDate);
      endOfDay.setHours(23, 59, 59, 999);

      const dayEntries = entries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= startOfDay && entryDate <= endOfDay;
      });

      setSelectedDayEntries(dayEntries);
    }
  }, [selectedDate, entries]);

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonth(e.target.value);
    setSelectedDate(null);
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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calendar size={32} className="text-blue-600" />
          <h1 className="text-2xl font-bold">التقرير الشهري</h1>
        </div>
        
        <select
          value={selectedMonth}
          onChange={handleMonthChange}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          {getMonthOptions().map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <MonthlyStats {...monthlyTotals} />

      <div className="bg-white rounded-lg shadow-lg p-6">
        <DayGrid
          days={getDaysInMonth(new Date(selectedMonth))}
          selectedDate={selectedDate}
          onDaySelect={setSelectedDate}
        />
      </div>

      {selectedDate && selectedDayEntries.length > 0 && (
        <DayDetailsModal
          date={selectedDate}
          entries={selectedDayEntries}
          onClose={() => setSelectedDate(null)}
          onEntriesChange={loadMonthlyData}
          {...calculateDayTotals(selectedDate, selectedDayEntries, dayStatuses)}
        />
      )}
    </div>
  );
};