import React from 'react';
import { motion } from 'motion/react';
import { BANK_DETAILS } from './constants';
import { Copy, Check, AlertTriangle, CreditCard, Zap } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Navigate } from 'react-router-dom';
import { toast } from 'sonner';

const Donate: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth?redirect=donate" />;

  const copyToClipboard = (text: string, index: number, bankName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    const label = bankName.toLowerCase().includes('aedc') ? 'meter number' : 'account number';
    toast.success(`${bankName} ${label} copied!`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-background transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-primary dark:text-accent mb-4">Support Sunnyvale Masjid</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Your generous donations sustain our community, maintain our facilities, and fund our educational programs.
          </p>
        </motion.div>

        {/* Warning Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-red-50 dark:bg-red-900/10 border-2 border-red-100 dark:border-red-900/20 rounded-2xl p-6 mb-10 flex items-start gap-4 transition-colors duration-300"
        >
          <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-full shrink-0">
            <AlertTriangle className="text-red-600 dark:text-red-500" size={24} />
          </div>
          <div>
            <h3 className="text-red-800 dark:text-red-400 font-bold text-lg mb-1 uppercase tracking-wider">Important Notice</h3>
            <p className="text-red-700 dark:text-red-300 font-medium">
              THIS PLATFORM DOES NOT PROCESS PAYMENTS DIRECTLY. 
              <span className="block mt-1">Please transfer manually using the bank details below and then submit a confirmation form.</span>
            </p>
          </div>
        </motion.div>

        {/* Bank Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {BANK_DETAILS.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 relative group overflow-hidden transition-colors duration-300"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity dark:text-white">
                {item.bank.includes('AEDC') ? <Zap size={80} /> : <CreditCard size={80} />}
              </div>
              
              <h3 className="text-accent font-bold text-sm mb-2 uppercase tracking-widest">{item.bank}</h3>
              <div className="mb-6">
                <p className="text-gray-400 dark:text-gray-500 text-xs mb-1">Account Number / Meter Number</p>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-2xl font-bold text-primary dark:text-white tracking-tight font-mono">{item.accountNumber}</span>
                  <button 
                    onClick={() => copyToClipboard(item.accountNumber, idx, item.bank)}
                    className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-accent hover:text-primary transition-all text-gray-400 dark:text-gray-500"
                    title="Copy to clipboard"
                  >
                    {copiedIndex === idx ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                </div>
              </div>
              
              <div>
                <p className="text-gray-400 dark:text-gray-500 text-xs mb-1">Account Name</p>
                <p className="text-primary dark:text-gray-300 font-medium">{item.accountName}</p>
              </div>

              {copiedIndex === idx && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 right-4 bg-green-500 text-white text-[10px] px-2 py-1 rounded font-bold"
                >
                  COPIED!
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Rules & Next Steps */}
        <div className="bg-primary rounded-3xl p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full islamic-pattern opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm">₦</span>
              Donation Rules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0"></div>
                  <p className="text-white/80">Minimum monthly donation is <span className="text-white font-bold">₦5,000</span>.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0"></div>
                  <p className="text-white/80">One-off donations of any amount are welcome.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0"></div>
                  <p className="text-white/80">Electricity credits (AEDC) are accepted for the Masjid's power needs.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0"></div>
                  <p className="text-white/80">Please keep your transfer receipt for confirmation.</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 text-center">
              <p className="text-white/60 mb-6 italic">Already made a transfer?</p>
              <a 
                href="/confirm" 
                className="inline-block bg-accent text-primary px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-accent/20"
              >
                Submit Confirmation Form
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
