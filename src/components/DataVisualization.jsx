import React from 'react';
import { motion } from 'framer-motion';

// Circular Progress Indicator
export const CircularProgress = ({ value, max = 100, label, color = 'emerald', isDarkMode }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const colorClasses = {
    emerald: isDarkMode ? 'text-emerald-400' : 'text-emerald-600',
    blue: isDarkMode ? 'text-blue-400' : 'text-blue-600',
    amber: isDarkMode ? 'text-amber-400' : 'text-amber-600',
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="transform -rotate-90 w-24 h-24">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={isDarkMode ? '#374151' : '#e5e7eb'}
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color === 'emerald' ? '#10b981' : color === 'blue' ? '#3b82f6' : '#f59e0b'}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-lg font-bold ${colorClasses[color]}`}>
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
      {label && (
        <span className={`text-xs mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {label}
        </span>
      )}
    </div>
  );
};

// Mini Line Graph
export const MiniLineGraph = ({ data, label, isDarkMode }) => {
  if (!data || data.length === 0) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="w-full">
      <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {label}
      </div>
      <div className="relative h-16 w-full">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <motion.polyline
            points={points}
            fill="none"
            stroke={isDarkMode ? '#10b981' : '#059669'}
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          {/* Gradient fill */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDarkMode ? '#10b981' : '#059669'} stopOpacity="0.3" />
              <stop offset="100%" stopColor={isDarkMode ? '#10b981' : '#059669'} stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.polygon
            points={`${points} 100,100 0,100`}
            fill="url(#gradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          />
        </svg>
      </div>
      <div className="flex justify-between text-xs mt-1">
        <span className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>
          {data[0]?.toFixed(1) || '--'}
        </span>
        <span className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>
          {data[data.length - 1]?.toFixed(1) || '--'}
        </span>
      </div>
    </div>
  );
};

// Data Card Component
export const DataCard = ({ icon, value, label, trend, isDarkMode, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`p-4 rounded-xl cursor-pointer transition-all ${
        isDarkMode
          ? 'bg-slate-800/60 border border-emerald-500/30 hover:border-emerald-500/60'
          : 'bg-white/80 border border-emerald-200 hover:border-emerald-400'
      } ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className={`${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
          {icon}
        </div>
        {trend && (
          <span
            className={`text-xs ${
              trend > 0
                ? isDarkMode
                  ? 'text-green-400'
                  : 'text-green-600'
                : isDarkMode
                ? 'text-red-400'
                : 'text-red-600'
            }`}
          >
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className={`text-2xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        {value}
      </div>
      <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {label}
      </div>
    </motion.div>
  );
};

