import React from 'react';
import { motion } from 'framer-motion';

const VoiceWave = ({ isActive }) => {
  if (!isActive) return null;

  const bars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="flex items-center justify-center gap-1 px-3 py-2">
      {bars.map((bar) => (
        <motion.div
          key={bar}
          className="w-1 bg-green-400 rounded-full"
          initial={{ height: 8 }}
          animate={{
            height: [8, 20, 8],
          }}
          transition={{
            duration: 0.8,
            delay: bar * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default VoiceWave;

