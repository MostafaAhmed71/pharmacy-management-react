import React, { useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Users, FileText, ChevronLeft } from 'lucide-react';
import { Entry } from '../types';
import { entriesService } from '../services/entriesService';
import { toast } from '../components/ui/Toast';

interface User {
  id: string;
  email: string;
  prescriptionsCount: number;
  totalAmount: number;
  totalBurden: number;
}

interface UserPrescriptionsModalProps {
  user: User;
  prescriptions: Entry[];
  onClose: () => void;
}

const UserPrescriptionsModal: React.FC<UserPrescriptionsModalProps> = ({ user, prescriptions, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-xl font-bold">روشتات المستخدم</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <ChevronLeft size={24} />
          </button>
        </div>

        <div className="p-6 border-b">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600">عدد الروشتات</h3>
              <p className="text-2xl font-bold text-blue-600">{prescriptions.length}</p>
            </div>
            <div className="glass p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600">إجمالي المبالغ</h3>
              <p className="text-2xl font-bold text-green-600">
                {prescriptions.reduce((sum, p) => sum + p.totalAmount, 0).toFixed(2)}
              </p>
            </div>
            <div className="glass p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600">إجمالي التحمل</h3>
              <p className="text-2xl font-bold text-purple-600">
                {prescriptions.reduce((sum, p) => sum + p.burdenAmount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">رقم العضوية</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">اسم الدكتور</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ الإجمالي</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">قيمة التحمل</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {prescriptions.map((prescription) => (
                <tr key={prescription.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(prescription.date).toLocaleDateString('ar-EG')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{prescription.membershipNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{prescription.doctorName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{prescription.totalAmount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{prescription.burdenAmount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const UsersDashboardPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userPrescriptions, setUserPrescriptions] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        // Ensure we're logged in
        const currentUser = auth.currentUser;
        if (!currentUser) {
          toast.error('يجب تسجيل الدخول أولاً');
          return;
        }

        // Migrate existing entries
        await entriesService.migrateExistingEntries();
        
        // Reload users after migration
        await loadUsers();
      } catch (error) {
        console.error('Error initializing:', error);
        toast.error('حدث خطأ أثناء تحميل البيانات');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const loadUsers = async () => {
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersData: User[] = [];

      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        
        // Get prescriptions for this user
        const prescriptions = await entriesService.getUserEntries(userDoc.id);

        usersData.push({
          id: userDoc.id,
          email: userData.email,
          prescriptionsCount: prescriptions.length,
          totalAmount: prescriptions.reduce((sum, p) => sum + p.totalAmount, 0),
          totalBurden: prescriptions.reduce((sum, p) => sum + p.burdenAmount, 0)
        });
      }

      setUsers(usersData);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error('حدث خطأ أثناء تحميل بيانات المستخدمين');
    }
  };

  const handleShowPrescriptions = async (user: User) => {
    try {
      const prescriptions = await entriesService.getUserEntries(user.id);
      setUserPrescriptions(prescriptions);
      setSelectedUser(user);
    } catch (error) {
      console.error('Error loading user prescriptions:', error);
      toast.error('حدث خطأ أثناء تحميل روشتات المستخدم');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Users className="text-blue-600" size={32} />
        <h1 className="text-2xl font-bold">المستخدمين</h1>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="glass p-6 rounded-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{user.email}</h3>
                  <p className="text-sm text-gray-600">
                    عدد الروشتات: {user.prescriptionsCount}
                  </p>
                </div>
                <button
                  onClick={() => handleShowPrescriptions(user)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FileText size={16} />
                  <span>عرض الروشتات</span>
                </button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">إجمالي المبالغ:</span>
                  <span className="font-semibold">{user.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">إجمالي التحمل:</span>
                  <span className="font-semibold">{user.totalBurden.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedUser && (
        <UserPrescriptionsModal
          user={selectedUser}
          prescriptions={userPrescriptions}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
};