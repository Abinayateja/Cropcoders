import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Loader2 } from 'lucide-react';

const MessageBubble = ({ msg, onReadAloud, isDarkMode, T }) => {
  const isUser = msg.isUser;
  const isError = msg.isError;

  // Format text into bullet points
  const formatText = (text) => {
    // Split by lines and format
    const lines = text.split('\n').filter(line => line.trim());
    const formatted = [];
    
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      
      // Check for bold markdown (**text**)
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
        formatted.push({
          type: 'bold',
          content: trimmed.replace(/\*\*/g, ''),
          key: `bold-${index}`,
        });
      }
      // Check for numbered list (1. 2. 3.)
      else if (/^\d+\.\s/.test(trimmed)) {
        formatted.push({
          type: 'numbered',
          content: trimmed,
          key: `numbered-${index}`,
        });
      }
      // Check for bullet points (• - *)
      else if (/^[•\-\*]\s/.test(trimmed)) {
        formatted.push({
          type: 'bullet',
          content: trimmed.replace(/^[•\-\*]\s/, ''),
          key: `bullet-${index}`,
        });
      }
      // Regular paragraph
      else if (trimmed.length > 0) {
        formatted.push({
          type: 'paragraph',
          content: trimmed,
          key: `para-${index}`,
        });
      }
    });

    return formatted.length > 0 ? formatted : [{ type: 'paragraph', content: text, key: 'default' }];
  };

  const formattedContent = formatText(msg.text);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full mb-4`}
    >
      <div
        className={`max-w-[85%] sm:max-w-[75%] p-5 sm:p-6 rounded-3xl shadow-xl ${
          isUser
            ? 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-br-lg border border-emerald-500/30'
            : isError
            ? 'bg-gradient-to-br from-red-600 to-red-700 text-white rounded-bl-lg'
            : isDarkMode
            ? 'bg-gradient-to-br from-slate-800/95 to-slate-850/95 text-gray-50 rounded-bl-lg border border-emerald-500/30 backdrop-blur-md shadow-emerald-500/10'
            : 'bg-gradient-to-br from-white/98 to-amber-50/80 text-gray-900 rounded-bl-lg border border-emerald-200/60 backdrop-blur-md shadow-emerald-500/5'
        }`}
      >
        {/* Image Preview */}
        {msg.image && (
          <div className="mb-4">
            <p
              className={`text-sm font-semibold mb-2 ${
                isUser ? 'text-blue-100' : isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              {T.diagnosisTitle}:
            </p>
            <img
              src={msg.image}
              alt="Crop diagnosis"
              className="w-full max-h-64 object-cover rounded-xl shadow-lg"
            />
          </div>
        )}

        {/* Message Content */}
        <div className={`space-y-2 text-[15px] sm:text-base leading-relaxed ${
          isError ? 'font-semibold' : 'font-normal'
        }`}>
          {formattedContent.map((item) => (
            <div key={item.key} className="break-words">
              {item.type === 'bold' && (
                <p className="font-bold text-lg sm:text-xl mb-3">{item.content}</p>
              )}
              {item.type === 'numbered' && (
                <div className="flex items-start mb-2 pl-4 relative">
                  <span className="absolute left-0 top-0.5 w-2 h-2 rounded-full bg-current opacity-60"></span>
                  <span>{item.content}</span>
                </div>
              )}
              {item.type === 'bullet' && (
                <div className="flex items-start mb-2">
                  <span className="mr-2 text-green-400">•</span>
                  <span>{item.content}</span>
                </div>
              )}
              {item.type === 'paragraph' && (
                <p className="mb-2 leading-7">{item.content}</p>
              )}
            </div>
          ))}
        </div>

        {/* Footer with timestamp and audio button */}
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-opacity-20 border-current">
          <span
            className={`text-[11px] sm:text-xs opacity-70 ${
              isUser ? 'text-blue-100' : isDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            {msg.timestamp}
          </span>
          {!isUser && !isError && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onReadAloud(msg.text, msg.id)}
              className={`p-2 rounded-full transition-all duration-200 ${
                msg.isPlayingAudio
                  ? 'bg-red-500 text-white'
                  : isDarkMode
                  ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title={T.voiceIcon}
            >
              {msg.isPlayingAudio ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;

