import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { motion } from 'motion/react';
import { LogIn, UserPlus, Mail, User as UserIcon, Lock, Info, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const queryParams = new URLSearchParams(location.search);
  const redirectPath = queryParams.get('redirect');

  useEffect(() => {
    if (user) {
      navigate(redirectPath ? `/${redirectPath}` : '/dashboard');
    }
  }, [user, navigate, redirectPath]);

  useEffect(() => {
    if (redirectPath) {
      toast.info('Please login or sign up to continue to the ' + redirectPath + ' page.');
    }
  }, [redirectPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    const userData = {
      name: isLogin ? (name || email.split('@')[0]) : name,
      email: email,
      phone: isLogin ? undefined : phone,
      address: isLogin ? undefined : address,
    };
    
    if (!isLogin && phone) {
      try {
        // Save phone number to Firebase for reminders
        await addDoc(collection(db, 'reminders'), {
          email: email,
          phone: phone,
          name: name,
          createdAt: serverTimestamp()
        });
        toast.success('Phone number saved for reminders!');
      } catch (error) {
        console.error('Error saving phone number to Firebase:', error);
        // We don't block login if Firebase fails, but we log it
      }
    }
    
    login(userData);
    toast.success(`Welcome, ${userData.name}!`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-background relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full h-full islamic-pattern pointer-events-none opacity-20"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800 relative z-10 transition-colors duration-300"
      >
        {redirectPath && (
          <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 p-3 rounded-xl flex items-center gap-3 text-blue-700 dark:text-blue-400 text-sm">
            <div className="bg-blue-100 dark:bg-blue-900/40 p-1 rounded-full"><Info size={16} /></div>
            <p>Authentication required to access the <strong>{redirectPath}</strong> page.</p>
          </div>
        )}

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/5 dark:bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            {isLogin ? <LogIn className="text-primary dark:text-accent" size={32} /> : <UserPlus className="text-primary dark:text-accent" size={32} />}
          </div>
          <h2 className="text-2xl font-bold text-primary dark:text-accent">{isLogin ? 'Welcome Back' : 'Join Our Community'}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            {isLogin ? 'Login to access your donation dashboard' : 'Create an account to track your contributions'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent outline-none transition-all dark:text-white"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent outline-none transition-all dark:text-white"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent outline-none transition-all dark:text-white"
                    placeholder="Enter your address"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent outline-none transition-all dark:text-white"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent outline-none transition-all dark:text-white"
                placeholder="••••••••"
                disabled
              />
            </div>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">* Password is not required for this local demo version.</p>
          </div>

          <button
            type="submit"
            className="w-full bg-primary dark:bg-accent dark:text-primary py-4 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-lg shadow-primary/20 dark:shadow-accent/20"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary dark:text-accent font-medium hover:underline transition-all"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
