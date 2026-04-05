import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User as UserIcon, Mail, Phone, MapPin, Save, Edit2 } from 'lucide-react';
import { toast } from 'sonner';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';

const Profile: React.FC = () => {
  const { user, updateUser, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update local user data
    updateUser({
      ...user,
      name,
      phone,
      address
    });

    // Update phone number in Firebase for reminders
    if (phone) {
      try {
        const remindersRef = collection(db, 'reminders');
        const q = query(remindersRef, where("email", "==", user.email));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          // Update existing reminder record
          const reminderDoc = querySnapshot.docs[0];
          await updateDoc(doc(db, 'reminders', reminderDoc.id), {
            phone: phone,
            name: name,
            updatedAt: serverTimestamp()
          });
        } else {
          // Create new reminder record if it doesn't exist
          await addDoc(remindersRef, {
            email: user.email,
            phone: phone,
            name: name,
            createdAt: serverTimestamp()
          });
        }
      } catch (error) {
        console.error('Error updating phone number in Firebase:', error);
      }
    }

    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800 transition-colors duration-300"
        >
          <div className="bg-primary p-8 text-center relative">
            <div className="absolute inset-0 islamic-pattern opacity-10"></div>
            <div className="relative z-10">
              <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/20 text-primary font-bold text-3xl">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-white/70 text-sm">{user.email}</p>
            </div>
          </div>

          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-primary dark:text-accent">Profile Details</h2>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 text-sm font-bold text-primary dark:text-accent hover:text-accent transition-colors"
              >
                {isEditing ? 'Cancel' : <><Edit2 size={16} /> Edit Profile</>}
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <UserIcon size={16} className="text-accent" /> Full Name
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Mail size={16} className="text-accent" /> Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-transparent rounded-xl text-gray-400 dark:text-gray-500 cursor-not-allowed"
                />
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">* Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Phone size={16} className="text-accent" /> Phone Number
                </label>
                <input
                  type="tel"
                  disabled={!isEditing}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                  placeholder="Not provided"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <MapPin size={16} className="text-accent" /> Address
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border ${isEditing ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary dark:focus:border-accent dark:text-white' : 'bg-gray-50 dark:bg-gray-800/50 border-transparent text-gray-500 dark:text-gray-400'}`}
                  placeholder="Not provided"
                />
              </div>

              {isEditing && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  type="submit"
                  className="w-full bg-primary dark:bg-accent dark:text-primary py-4 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-lg flex items-center justify-center gap-2 shadow-primary/20 dark:shadow-accent/20"
                >
                  <Save size={18} /> Save Changes
                </motion.button>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
