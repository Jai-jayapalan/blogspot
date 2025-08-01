import React, { useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import { motion } from 'framer-motion';

const Profile = () => {
  const { userData } = useAppContext()

  if (!userData) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-lg">
        No profile data available.
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="w-full max-w-4xl bg-white/70 backdrop-blur-md shadow-xl rounded-xl p-6 sm:p-10"
      >
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src={userData.profilePic}
            alt="Profile"
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white shadow-md"
          />
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-800">
            {userData.userName}
          </h2>
          <p className="text-sm text-gray-500">{userData.userEmail}</p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center sm:text-left">
          <div>
            <p className="text-sm font-medium text-gray-500">Full Name</p>
            <p className="text-lg font-semibold text-gray-800">{userData.userName}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Email Address</p>
            <p className="text-lg font-semibold text-gray-800">{userData.userEmail}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Phone Number</p>
            <p className="text-lg font-semibold text-gray-800">{userData.phoneNumber || '—'}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Address</p>
            <p className="text-lg font-semibold text-gray-800">{userData.address || '—'}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;