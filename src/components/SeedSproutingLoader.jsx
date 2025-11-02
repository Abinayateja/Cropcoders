import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Network } from 'lucide-react';

const SeedSproutingLoader = ({ isDarkMode }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <div className="text-center">
        {/* Seed */}
        <motion.div
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className={`w-20 h-20 rounded-full ${isDarkMode ? 'bg-amber-600' : 'bg-amber-500'} mx-auto flex items-center justify-center shadow-2xl`}>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Sprout className="w-10 h-10 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Sprout growth animation */}
        <div className="relative h-32 w-1 mx-auto mb-8">
          <motion.div
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 ${
              isDarkMode ? 'bg-emerald-400' : 'bg-emerald-500'
            }`}
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
          />
        </div>

        {/* Digital network nodes */}
        <div className="flex justify-center gap-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 2 + i * 0.2,
                type: 'spring',
                stiffness: 200,
              }}
            >
              <motion.div
                className={`w-3 h-3 rounded-full ${
                  isDarkMode ? 'bg-emerald-400' : 'bg-emerald-500'
                }`}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Connecting lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.line
              key={i}
              x1="50%"
              y1="60%"
              x2={`${30 + i * 10}%`}
              y2="80%"
              stroke={isDarkMode ? '#10b981' : '#059669'}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                delay: 2.5 + i * 0.1,
                duration: 0.8,
              }}
            />
          ))}
        </svg>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className={`mt-8 text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-100'}`}
        >
          Digital Krishi Officer
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2 }}
          className={`text-sm ${isDarkMode ? 'text-emerald-300' : 'text-emerald-200'}`}
        >
          Growing your farming future...
        </motion.div>
      </div>
    </div>
  );
};

export default SeedSproutingLoader;

