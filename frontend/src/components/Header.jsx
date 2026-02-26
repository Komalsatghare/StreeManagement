import React from 'react';
import { User, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-between items-center mb-6 sm:mb-8 desktop:mb-0"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl desktop:text-[1.75rem] font-bold text-gray-800 tracking-tight">Stress Relief</h1>
        <p className="text-gray-600 text-sm sm:text-base desktop:text-sm mt-0.5">Welcome, Emma!</p>
      </div>
      <div className="flex gap-2 sm:gap-4">
        <button className="p-2 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow" aria-label="Notifications">
          <Bell size={22} className="text-gray-600 desktop:w-5 desktop:h-5" />
        </button>
        <button className="p-2 rounded-full bg-slate-800 shadow-sm hover:shadow-md transition-shadow text-white" aria-label="Profile">
          <User size={22} className="desktop:w-5 desktop:h-5" />
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
