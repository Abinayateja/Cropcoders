import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Camera, Image as ImageIcon, Send, Sprout, Loader2 } from 'lucide-react';

const SeedToGrowInput = ({
  value,
  onChange,
  onSend,
  onVoiceClick,
  onImageClick,
  onCameraClick,
  isRecording,
  isLoading,
  placeholder,
  base64Image,
  isDarkMode,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasContent, setHasContent] = useState(false);

  React.useEffect(() => {
    setHasContent(value.trim().length > 0 || !!base64Image);
  }, [value, base64Image]);

  const handleInputChange = (e) => {
    onChange(e);
    setHasContent(e.target.value.trim().length > 0);
  };

  return (
    <div className="relative w-full">
      {/* Seed/Input Container */}
      <motion.div
        className={`relative flex items-center gap-2 px-4 py-3 rounded-2xl border-2 transition-all duration-300 ${
          isDarkMode
            ? 'bg-slate-800/90 border-emerald-600/30'
            : 'bg-white/95 border-emerald-200/50'
        } ${
          isFocused || hasContent
            ? isDarkMode
              ? 'border-emerald-500 shadow-lg shadow-emerald-500/20'
              : 'border-emerald-400 shadow-lg shadow-emerald-400/20'
            : ''
        }`}
        animate={{
          scale: isFocused ? 1.02 : 1,
          boxShadow: isFocused
            ? isDarkMode
              ? '0 10px 40px rgba(16, 185, 129, 0.2)'
              : '0 10px 40px rgba(16, 185, 129, 0.15)'
            : '0 4px 6px rgba(0, 0, 0, 0.1)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Leaf indicator when voice is active */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="absolute -left-2 -top-2"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <Sprout className="w-6 h-6 text-emerald-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Camera button with swell effect */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCameraClick}
          className={`p-2 rounded-xl transition-all ${
            isDarkMode
              ? 'bg-slate-700/50 hover:bg-slate-600 text-emerald-400'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
          }`}
          title="Take photo"
        >
          <Camera className="w-5 h-5" />
        </motion.button>

        {/* Image upload button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onImageClick}
          className={`p-2 rounded-xl transition-all ${
            base64Image
              ? 'bg-emerald-600 text-white'
              : isDarkMode
              ? 'bg-slate-700/50 hover:bg-slate-600 text-emerald-400'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
          }`}
          title="Upload image"
        >
          <ImageIcon className="w-5 h-5" />
        </motion.button>

        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`flex-1 bg-transparent outline-none text-base ${
            isDarkMode ? 'text-gray-100 placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'
          }`}
          disabled={isLoading || !!base64Image}
        />

        {/* Voice button - Always visible and prominent */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={onVoiceClick}
          className={`p-2.5 rounded-xl transition-all shadow-md flex-shrink-0 ${
            isRecording
              ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-red-500/50 animate-pulse'
              : isDarkMode
              ? 'bg-gradient-to-br from-emerald-600/90 to-emerald-700/90 hover:from-emerald-500 hover:to-emerald-600 text-white border border-emerald-500/50'
              : 'bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white border border-emerald-400/50'
          }`}
          title="Voice input - Click to speak"
        >
          <Mic className="w-6 h-6" />
        </motion.button>

        {/* Send button - blooms when content is ready */}
        <AnimatePresence>
          {(hasContent || base64Image) && (
            <motion.button
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSend}
              disabled={isLoading}
              className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 flex-shrink-0"
              title="Send message"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SeedToGrowInput;

