import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sprout, Wheat } from 'lucide-react';

const FloatingIcons = () => {
  const icons = [
    { Icon: Leaf, delay: 0, duration: 20, x: '10%', y: '20%' },
    { Icon: Sprout, delay: 2, duration: 25, x: '80%', y: '30%' },
    { Icon: Wheat, delay: 4, duration: 18, x: '50%', y: '70%' },
    { Icon: Leaf, delay: 6, duration: 22, x: '20%', y: '80%' },
    { Icon: Sprout, delay: 3, duration: 24, x: '75%', y: '60%' },
    { Icon: Wheat, delay: 5, duration: 19, x: '40%', y: '10%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [0.8, 1.2, 0.8],
            x: [
              item.x,
              `calc(${item.x} + 30px)`,
              `calc(${item.x} - 20px)`,
              item.x,
            ],
            y: [
              item.y,
              `calc(${item.y} + 40px)`,
              `calc(${item.y} - 30px)`,
              item.y,
            ],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: item.x,
            top: item.y,
          }}
          className="text-green-400/20"
        >
          <item.Icon className="w-8 h-8 sm:w-12 sm:h-12" />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;

