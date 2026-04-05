import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { Navigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { BANK_DETAILS } from './constants';
import { LayoutDashboard, Heart, History, Settings, Copy, CheckCircle, Calendar as CalendarIcon } from 'lucide-react';

interface DonationRecord {
  id: string;
  name: string;
  amount: string;
  purpose: string;
  timestamp: string;
  userEmail: string;
}

const Dashboard: React.FC = () => {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const isConfirmed = queryParams.get('confirmed') === 'true';
  const [history, setHistory] = useState<DonationRecord[]>([]);

  useEffect(() => {
    if (user) {
      const allHistory: DonationRecord[] = JSON.parse(localStorage.getItem('donation_history') || '[]');
      const userHistory = allHistory.filter(record => record.userEmail === user.email);
      setHistory(userHistory);
    }
  }, [user]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;

  return (
    <div className="min-h-screen bg-background py-8 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-primary dark:text-accent">Assalamu Alaikum, {user.name}</h1>
            <p className="text-gray-500 dark:text-gray-400">Welcome to your community dashboard.</p>
          </div>
          <Link 
            to="/donate" 
            className="bg-accent text-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-accent/20"
          >
            <Heart size={18} /> New Donation
          </Link>
        </div>

        {isConfirmed && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30 text-green-800 dark:text-green-400 p-4 rounded-xl mb-8 flex items-center gap-3"
          >
            <CheckCircle className="text-green-500" />
            <p className="font-medium">Your donation confirmation has been submitted successfully! Jazakumullahu Khairan.</p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
                <p className="text-gray-400 dark:text-gray-500 text-sm mb-1">Membership Status</p>
                <p className="text-xl font-bold text-primary dark:text-white">Active Member</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
                <p className="text-gray-400 dark:text-gray-500 text-sm mb-1">Total Contributions</p>
                <p className="text-xl font-bold text-primary dark:text-white">
                  ₦{history.reduce((acc, curr) => acc + Number(curr.amount), 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Bank Details Section (BOLD) */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border-2 border-accent/20 shadow-lg transition-colors duration-300">
              <h2 className="text-xl font-bold text-primary dark:text-accent mb-6 flex items-center gap-2">
                <LayoutDashboard size={20} className="text-accent" /> Donation Instructions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm leading-relaxed">
                To support the Masjid, please make a manual transfer to any of the accounts below. After payment, click the "Confirm Donation" button to notify the administration.
              </p>
              
              <div className="space-y-4">
                {BANK_DETAILS.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors duration-300">
                    <div>
                      <p className="text-accent font-bold text-xs uppercase tracking-widest mb-1">{item.bank}</p>
                      <p className="text-xl font-mono font-bold text-primary dark:text-white">{item.accountNumber}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{item.accountName}</p>
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(item.accountNumber);
                        toast.success(`${item.bank} account number copied!`);
                      }}
                      className="flex items-center gap-2 text-sm font-bold text-primary dark:text-white hover:text-accent transition-colors bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow-sm"
                    >
                      <Copy size={16} /> Copy
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Donation History Section */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
              <h2 className="text-xl font-bold text-primary dark:text-accent mb-6 flex items-center gap-2">
                <History size={20} className="text-accent" /> Past Donations
              </h2>
              {history.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
                        <th className="pb-4 font-medium">Date</th>
                        <th className="pb-4 font-medium">Purpose</th>
                        <th className="pb-4 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                      {history.map((record) => (
                        <tr key={record.id} className="text-sm">
                          <td className="py-4 flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <CalendarIcon size={14} className="text-accent" />
                            {new Date(record.timestamp).toLocaleDateString()}
                          </td>
                          <td className="py-4 font-medium text-primary dark:text-white">{record.purpose}</td>
                          <td className="py-4 text-right font-bold text-primary dark:text-accent">₦{Number(record.amount).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-gray-400 dark:text-gray-500 italic">No donation history found yet.</p>
                  <Link to="/donate" className="text-accent font-bold hover:underline mt-2 inline-block">Make your first donation</Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-primary rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 islamic-pattern opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <History size={18} className="text-accent" /> Recent Activity
                </h3>
                <div className="space-y-4">
                  {history.slice(0, 3).map(record => (
                    <div key={record.id} className="border-l-2 border-accent pl-4 py-1">
                      <p className="text-sm font-bold text-white">Donated ₦{Number(record.amount).toLocaleString()}</p>
                      <p className="text-xs text-white/50">{record.purpose}</p>
                    </div>
                  ))}
                  <div className="border-l-2 border-accent pl-4 py-1">
                    <p className="text-sm font-bold text-white">Account Created</p>
                    <p className="text-xs text-white/50">Welcome!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
              <h3 className="text-lg font-bold text-primary dark:text-accent mb-4 flex items-center gap-2">
                <Settings size={18} className="text-accent" /> Account Info
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 dark:text-gray-500 text-[10px] uppercase">Email</p>
                  <p className="text-sm font-medium truncate dark:text-white">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-400 dark:text-gray-500 text-[10px] uppercase">Phone</p>
                  <p className="text-sm font-medium dark:text-white">{user.phone || 'Not provided'}</p>
                </div>
                <Link to="/profile" className="text-accent text-xs font-bold hover:underline inline-block mt-2">Edit Profile</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
