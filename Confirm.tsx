import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MOSQUE_EMAIL } from './constants';
import { Send, FileText, DollarSign, User as UserIcon, MessageSquare, AlertCircle, Upload, FileCheck } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Confirm: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    amount: '',
    purpose: '',
    message: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && !formData.name) {
      setFormData(prev => ({ ...prev, name: user.name }));
    }
  }, [user]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth?redirect=confirm" />;

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name' && !value.trim()) error = 'Name is required';
    if (name === 'amount') {
      if (!value) error = 'Amount is required';
      else if (Number(value) < 5000) error = 'Minimum donation is ₦5,000';
    }
    if (name === 'purpose' && !value) error = 'Please select a purpose';
    
    setErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      toast.success(`File "${selectedFile.name}" selected`);
    }
  };

  const validateAll = () => {
    const nameValid = validateField('name', formData.name);
    const amountValid = validateField('amount', formData.amount);
    const purposeValid = validateField('purpose', formData.purpose);
    return nameValid && amountValid && purposeValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    if (!validateAll()) {
      e.preventDefault();
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    // Save to local storage for history
    const history = JSON.parse(localStorage.getItem('donation_history') || '[]');
    const newDonation = {
      ...formData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      userEmail: user.email,
      hasReceipt: !!file
    };
    localStorage.setItem('donation_history', JSON.stringify([newDonation, ...history]));
    
    toast.success('Submitting donation record...');
    // Form will continue to FormSubmit via the action attribute
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-background transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl font-bold text-primary dark:text-accent mb-4">Confirm Your Donation</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Please fill out this form after making your manual transfer so we can track and acknowledge your contribution.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800 transition-colors duration-300"
        >
          <form 
            action={`https://formsubmit.co/${MOSQUE_EMAIL}`} 
            method="POST" 
            enctype="multipart/form-data"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* FormSubmit Config */}
            <input type="hidden" name="_subject" value="New Donation Confirmation - Sunnyvale Masjid" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={window.location.origin + "/dashboard?confirmed=true"} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <UserIcon size={16} className="text-accent" /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <DollarSign size={16} className="text-accent" /> Amount (₦)
                </label>
                <input
                  type="number"
                  name="amount"
                  min="5000"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.amount ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Min. 5000"
                />
                {errors.amount && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.amount}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                <FileText size={16} className="text-accent" /> Purpose of Donation
              </label>
              <select 
                name="purpose" 
                value={formData.purpose}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${errors.purpose ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'}`}
              >
                <option value="">Select Purpose</option>
                <option value="Monthly Contribution">Monthly Contribution</option>
                <option value="Masjid Maintenance">Masjid Maintenance</option>
                <option value="Alhamideen Academy">Alhamideen Academy</option>
                <option value="School Construction">School Construction</option>
                <option value="Ramadan Program">Ramadan Program</option>
                <option value="Zakat / Sadaqah">Zakat / Sadaqah</option>
                <option value="Electricity (AEDC)">Electricity (AEDC)</option>
                <option value="Other">Other</option>
              </select>
              {errors.purpose && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.purpose}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                <Upload size={16} className="text-accent" /> Donation Receipt (Optional)
              </label>
              <div className="relative">
                <input
                  type="file"
                  name="attachment"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="receipt-upload"
                />
                <label 
                  htmlFor="receipt-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-primary dark:hover:border-accent transition-all group"
                >
                  {file ? (
                    <>
                      <FileCheck className="text-green-500" size={20} />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{file.name}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="text-gray-400 group-hover:text-primary dark:group-hover:text-accent" size={20} />
                      <span className="text-sm text-gray-500 dark:text-gray-400">Click to upload receipt (Image or PDF)</span>
                    </>
                  )}
                </label>
              </div>
              <p className="text-[10px] text-gray-400 mt-1 italic">Max file size: 5MB</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                <MessageSquare size={16} className="text-accent" /> Message / Notes
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                placeholder="Any additional details or prayers..."
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Confirmation'} <Send size={18} />
              </button>
              <p className="text-center text-[10px] text-gray-400 mt-4">
                By submitting, an email will be sent to the mosque administration for verification.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Confirm;
