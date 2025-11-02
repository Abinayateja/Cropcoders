import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Loader2 } from 'lucide-react';

const MessageBubble = ({ msg, onReadAloud, isDarkMode, T }) => {
  const isUser = msg.isUser;
  const isError = msg.isError;

  // Enhanced text formatting with ChatGPT-like style
  const formatText = (text) => {
    if (!text) return [{ type: 'paragraph', content: '', key: 'default' }];
    
    // Split by lines but preserve empty lines for paragraph spacing
    const lines = text.split('\n');
    const formatted = [];
    
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      
      // Skip empty lines unless they're intentional paragraph breaks
      if (trimmed.length === 0) {
        // Add paragraph break only if previous line was not empty
        if (formatted.length > 0 && formatted[formatted.length - 1].type !== 'break') {
          formatted.push({
            type: 'break',
            content: '',
            key: `break-${index}`,
          });
        }
        return;
      }
      
      // Process markdown-style bold text (**text** or **text)
      const boldRegex = /\*\*(.*?)\*\*/g;
      let hasBold = boldRegex.test(trimmed);
      boldRegex.lastIndex = 0; // Reset regex
      
      // Check for bold heading-style lines (entire line is bold)
      if (trimmed.startsWith('**') && (trimmed.endsWith('**') || trimmed.includes('**:'))) {
        const boldContent = trimmed.replace(/\*\*/g, '').replace(/^(\*\*)?(.*?)(\*\*)?:?\s*$/, '$2');
        formatted.push({
          type: 'bold',
          content: boldContent,
          key: `bold-${index}`,
        });
        return;
      }
      
      // Check for numbered list (1. 2. 3. etc.)
      const numberedMatch = trimmed.match(/^(\d+)\.\s(.+)$/);
      if (numberedMatch) {
        const [, number, content] = numberedMatch;
        // Check if content has inline bold
        formatted.push({
          type: 'numbered',
          number: number,
          content: content,
          hasBold: hasBold,
          key: `numbered-${index}`,
        });
        return;
      }
      
      // Check for bullet points (• - * etc.)
      const bulletMatch = trimmed.match(/^[•\-\*]\s(.+)$/);
      if (bulletMatch) {
        formatted.push({
          type: 'bullet',
          content: bulletMatch[1],
          hasBold: hasBold,
          key: `bullet-${index}`,
        });
        return;
      }
      
      // Regular paragraph with potential inline formatting
      formatted.push({
        type: 'paragraph',
        content: trimmed,
        hasBold: hasBold,
        key: `para-${index}`,
      });
    });

    return formatted.length > 0 ? formatted : [{ type: 'paragraph', content: text, key: 'default' }];
  };
  
  // Helper function to render text with inline bold formatting
  const renderTextWithFormatting = (content) => {
    if (!content) return null;
    
    // Split by **bold** markers and render appropriately
    const parts = [];
    const regex = /\*\*(.*?)\*\*/g;
    let lastIndex = 0;
    let match;
    
    while ((match = regex.exec(content)) !== null) {
      // Add text before bold
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: content.substring(lastIndex, match.index) });
      }
      // Add bold text
      parts.push({ type: 'bold', content: match[1] });
      lastIndex = regex.lastIndex;
    }
    
    // Add remaining text
    if (lastIndex < content.length) {
      parts.push({ type: 'text', content: content.substring(lastIndex) });
    }
    
    // If no bold markers found, return simple text
    if (parts.length === 0) {
      parts.push({ type: 'text', content: content });
    }
    
    return (
      <>
        {parts.map((part, idx) => 
          part.type === 'bold' ? (
            <strong key={idx} className="font-semibold">{part.content}</strong>
          ) : (
            <span key={idx}>{part.content}</span>
          )
        )}
      </>
    );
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

        {/* Message Content - ChatGPT-like formatting */}
        <div className={`text-[15px] sm:text-base leading-relaxed ${
          isError ? 'font-semibold' : 'font-normal'
        }`}>
          {formattedContent.map((item) => (
            <div key={item.key} className="break-words">
              {item.type === 'bold' && (
                <p className="font-semibold text-base sm:text-lg mb-3 mt-2 first:mt-0">{item.content}</p>
              )}
              {item.type === 'numbered' && (
                <div className="flex items-start mb-2.5 pl-5 relative">
                  <span className="absolute left-1 top-1 text-sm font-medium opacity-80">{item.number}.</span>
                  <span className="ml-2 leading-7">{renderTextWithFormatting(item.content)}</span>
                </div>
              )}
              {item.type === 'bullet' && (
                <div className="flex items-start mb-2.5">
                  <span className={`mr-2.5 mt-1 text-lg ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>•</span>
                  <span className="leading-7 flex-1">{renderTextWithFormatting(item.content)}</span>
                </div>
              )}
              {item.type === 'paragraph' && (
                <p className="mb-3 leading-7 last:mb-0">{renderTextWithFormatting(item.content)}</p>
              )}
              {item.type === 'break' && (
                <div className="h-3"></div>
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

