import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  ClipboardList,
  Users,
  LogOut,
  ChevronLeft,
  Search
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { toast } from '../ui/Toast';
import { DoctorsSearchModal } from '../doctors/DoctorsSearchModal';

export const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showDoctorsSearch, setShowDoctorsSearch] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/auth');
      toast.success('تم تسجيل الخروج بنجاح');
    } catch (error) {
      console.error('Error logging out:', error);
      toast.error('حدث خطأ أثناء تسجيل الخروج');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-72 glass-dark text-gray-800">
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-white border-opacity-10">
            <h1 className="text-2xl font-bold">نظام إدارة الصيدلية</h1>
            <p className="text-sm text-gray-600 mt-1">مرحباً بك في لوحة التحكم</p>
          </div>
          
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              <li>
                <Link
                  to="/dashboard"
                  className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                >
                  <LayoutDashboard size={20} />
                  <span>الرئيسية</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/users"
                  className={`nav-link ${isActive('/dashboard/users') ? 'active' : ''}`}
                >
                  <Users size={20} />
                  <span>المستخدمين</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/daily-report"
                  className={`nav-link ${isActive('/dashboard/daily-report') ? 'active' : ''}`}
                >
                  <FileText size={20} />
                  <span>التقرير اليومي</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/monthly-report"
                  className={`nav-link ${isActive('/dashboard/monthly-report') ? 'active' : ''}`}
                >
                  <Calendar size={20} />
                  <span>التقرير الشهري</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard/monthly-claim"
                  className={`nav-link ${isActive('/dashboard/monthly-claim') ? 'active' : ''}`}
                >
                  <ClipboardList size={20} />
                  <span>المطالبة الشهرية</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </Link>
              </li>
              <li>
                <button
                  onClick={() => setShowDoctorsSearch(true)}
                  className="nav-link w-full text-right"
                >
                  <Search size={20} />
                  <span>بحث عن الأطباء</span>
                  <ChevronLeft className="mr-auto" size={16} />
                </button>
              </li>
            </ul>
          </nav>

          <div className="p-4 border-t border-white border-opacity-10">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 p-3 w-full text-red-600 hover:bg-red-50 hover:bg-opacity-20 rounded-lg transition-all duration-300"
            >
              <LogOut size={20} />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>

      {showDoctorsSearch && (
        <DoctorsSearchModal onClose={() => setShowDoctorsSearch(false)} />
      )}
    </div>
  );
};