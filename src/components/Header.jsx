import React from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

const Header = ({ title, isDarkMode, onThemeToggle, language }) => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`bg-gradient-to-r ${
        isDarkMode
          ? 'from-emerald-900 via-emerald-800 to-emerald-900'
          : 'from-emerald-600 via-emerald-500 to-emerald-600'
      } p-4 sm:p-6 rounded-t-3xl shadow-2xl relative overflow-hidden border-b ${isDarkMode ? 'border-emerald-700/50' : 'border-emerald-400/30'}`}
    >
      {/* Animated shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="relative"
          >
            <Leaf className="w-8 h-8 sm:w-12 sm:h-12 text-white drop-shadow-lg" />
            <motion.div
              className="absolute inset-0 bg-white/30 rounded-full blur-xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight drop-shadow-lg">
            {title}
          </h1>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onThemeToggle}
          className="p-2.5 sm:p-3 rounded-xl text-white backdrop-blur-sm transition-all duration-200 bg-white/20 hover:bg-white/30 border border-white/20 shadow-lg"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? (
            <span className="text-2xl">☀️</span>
          ) : (
            <span className="text-2xl">🌙</span>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Header;

