import React from 'react';
import { motion } from 'framer-motion';

const FieldDataOverlay = ({ isDarkMode, activeGeoPoint, onGeoPointClick }) => {
  // Generate grid points for the farm field - fewer on mobile
  const gridRows = window.innerWidth < 640 ? 4 : 6;
  const gridCols = window.innerWidth < 640 ? 4 : 8;
  const gridPoints = [];

  for (let row = 0; row < gridRows; row++) {
    for (let col = 0; col < gridCols; col++) {
      gridPoints.push({
        id: `grid-${row}-${col}`,
        row,
        col,
        x: (col / gridCols) * 100,
        y: (row / gridRows) * 100,
        sector: `${String.fromCharCode(65 + row)}${col + 1}`, // A1, A2, etc.
      });
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: window.innerWidth < 640 ? 0.15 : 0.25 }}>
      {/* Base farm field pattern */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
        <defs>
          <pattern
            id="farmGrid"
            x="0"
            y="0"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke={isDarkMode ? '#10b981' : '#065f46'}
              strokeWidth="0.5"
              opacity="0.3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#farmGrid)" />
      </svg>

      {/* Animated grid points */}
      {gridPoints.map((point) => (
        <motion.div
          key={point.id}
          className={`absolute w-2 h-2 rounded-full ${
            isDarkMode ? 'bg-emerald-500' : 'bg-emerald-600'
          }`}
          style={{
            left: `${point.x}%`,
            top: `${point.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3,
            delay: (point.row + point.col) * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Subtle crop row animations */}
      {Array.from({ length: gridRows }).map((_, i) => (
        <motion.div
          key={`row-${i}`}
          className={`absolute left-0 right-0 h-px ${
            isDarkMode ? 'bg-emerald-400/20' : 'bg-emerald-700/30'
          }`}
          style={{
            top: `${(i / gridRows) * 100}%`,
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
};

export default FieldDataOverlay;

