import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SplashScreen } from './components/SplashScreen';
import { LoginPage } from './pages/auth/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DataEntryPage } from './pages/DataEntryPage';
import { DailyReportPage } from './pages/reports/DailyReportPage';
import { MonthlyReportPage } from './pages/reports/MonthlyReportPage';
import { MonthlyClaimPage } from './pages/claims/MonthlyClaimPage';
import { UsersDashboardPage } from './pages/UsersDashboardPage';
import { DataReviewPage } from './pages/reports/DataReviewPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/auth" element={<LoginPage />} />
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DataEntryPage />} />
          <Route path="users" element={<UsersDashboardPage />} />
          <Route path="daily-report" element={<DailyReportPage />} />
          <Route path="monthly-report" element={<MonthlyReportPage />} />
          <Route path="monthly-claim" element={<MonthlyClaimPage />} />
          <Route path="review-data" element={<DataReviewPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;