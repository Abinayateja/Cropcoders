import React from 'react';
import { motion } from 'framer-motion';

// Water Ripple Effect Button
export const RippleButton = ({ children, onClick, className, disabled, ...props }) => {
  const [ripples, setRipples] = React.useState([]);

  const handleClick = (e) => {
    if (disabled) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = {
      id: Date.now(),
      x,
      y,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    if (onClick) onClick(e);
  };

  return (
    <motion.button
      className={`relative overflow-hidden ${className}`}
      onClick={handleClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
          }}
          animate={{
            width: 200,
            height: 200,
            x: -100,
            y: -100,
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        />
      ))}
    </motion.button>
  );
};

// Soil Displacement Effect Button
export const SoilButton = ({ children, onClick, className, disabled, ...props }) => {
  return (
    <motion.button
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      {...props}
    >
      {/* Soil particles effect on click */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileTap={{
          opacity: [0, 1, 0],
          transition: { duration: 0.3 },
        }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-amber-700/40"
            style={{
              left: '50%',
              top: '50%',
            }}
            initial={{ scale: 0, x: 0, y: 0 }}
            whileTap={{
              scale: [0, 1, 0.8],
              x: [
                0,
                (Math.random() - 0.5) * 40,
                (Math.random() - 0.5) * 60,
              ],
              y: [
                0,
                (Math.random() - 0.5) * 40,
                (Math.random() - 0.5) * 60,
              ],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 0.5,
              delay: i * 0.05,
            }}
          />
        ))}
      </motion.div>
      {children}
    </motion.button>
  );
};

