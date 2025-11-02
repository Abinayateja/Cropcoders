import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const LanguageSelector = ({ language, onLanguageChange, translations, languageLocked, onToggleLock, isDarkMode }) => {
  const languages = Object.keys(translations);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2"
    >
      <Globe className={`w-5 h-5 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
      <select
        value={language}
        onChange={(e) => onLanguageChange(e.target.value)}
        className={`px-4 py-2 rounded-xl font-semibold text-sm cursor-pointer transition-all duration-200 ${
          isDarkMode
            ? 'bg-gray-800/80 text-white border border-gray-700 hover:border-green-500/50 focus:border-green-500'
            : 'bg-white/90 text-gray-900 border border-gray-300 hover:border-green-500 focus:border-green-500'
        } focus:outline-none focus:ring-2 focus:ring-green-500/30 backdrop-blur-sm`}
      >
        {languages.map((lang) => (
          <option key={lang} value={lang} className="bg-gray-900">
            {translations[lang].language}
          </option>
        ))}
      </select>
      {languageLocked && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={onToggleLock}
          className={`p-2 rounded-lg transition-all duration-200 ${
            isDarkMode
              ? 'bg-gray-800/80 text-green-400 hover:bg-gray-700 border border-gray-700'
              : 'bg-white/90 text-green-600 hover:bg-gray-100 border border-gray-300'
          } backdrop-blur-sm`}
          title="Unlock language (auto-detect)"
        >
          🔒
        </motion.button>
      )}
    </motion.div>
  );
};

export default LanguageSelector;

