import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const DynamicGeoResponse = ({ 
  fromPosition, 
  toPosition, 
  data, 
  onComplete,
  isDarkMode 
}) => {
  const [showDataWidget, setShowDataWidget] = useState(false);

  useEffect(() => {
    if (toPosition) {
      // Show data widget after beam animation
      const timer = setTimeout(() => {
        setShowDataWidget(true);
        // Hide widget and complete after 3 seconds
        setTimeout(() => {
          setShowDataWidget(false);
          if (onComplete) onComplete();
        }, 3000);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [toPosition, onComplete]);

  if (!toPosition || !fromPosition) return null;

  // Calculate angle and distance for beam
  const dx = toPosition.x - fromPosition.x;
  const dy = toPosition.y - fromPosition.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return (
    <>
      {/* Beam of light animation */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: `${fromPosition.x}%`,
          top: `${fromPosition.y}%`,
          width: `${distance}%`,
          transformOrigin: 'left center',
        }}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ 
          opacity: [0, 1, 0.8, 0],
          scaleX: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1,
          ease: 'easeInOut',
        }}
      >
        <div
          className="h-1 bg-gradient-to-r from-emerald-400 via-green-300 to-transparent"
          style={{
            transform: `rotate(${angle}deg)`,
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.8), 0 0 40px rgba(16, 185, 129, 0.4)',
          }}
        />
      </motion.div>

      {/* Data widget at target location */}
      {showDataWidget && (
        <motion.div
          className={`absolute rounded-xl p-3 shadow-2xl backdrop-blur-md ${
            isDarkMode
              ? 'bg-emerald-900/90 border border-emerald-500/50 text-white'
              : 'bg-white/95 border border-emerald-300 text-gray-900'
          }`}
          style={{
            left: `${toPosition.x}%`,
            top: `${toPosition.y}%`,
            transform: 'translate(-50%, -50%)',
            minWidth: '120px',
          }}
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold">{data?.location || 'Field Point'}</span>
          </div>
          <div className="text-sm font-bold">{data?.value || '--'}</div>
          {data?.label && (
            <div className="text-xs opacity-70 mt-1">{data.label}</div>
          )}
        </motion.div>
      )}
    </>
  );
};

export default DynamicGeoResponse;

