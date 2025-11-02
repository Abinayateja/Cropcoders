import React from 'react';
import { motion } from 'framer-motion';
import MessageBubble from './MessageBubble';
import VoiceWave from './VoiceWave';

const ChatContainer = ({
  messages,
  isLoading,
  isDiagnosing,
  isDarkMode,
  onReadAloud,
  T,
  messagesEndRef,
}) => {
  return (
    <div
      className={`relative flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar min-h-0 ${
        isDarkMode
          ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950'
          : 'bg-gradient-to-b from-amber-50/30 via-transparent to-amber-50/30'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center h-full"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className={`text-6xl ${isDarkMode ? 'text-gray-700' : 'text-gray-300'}`}>
                  🌾
                </span>
              </motion.div>
              <p className={`mt-4 text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {T.welcome || 'Start chatting with your Digital Krishi Officer'}
              </p>
            </div>
          </motion.div>
        )}

        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            msg={msg}
            onReadAloud={onReadAloud}
            isDarkMode={isDarkMode}
            T={T}
          />
        ))}

        {(isLoading || isDiagnosing) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start mb-4"
          >
            <div
              className={`flex items-center space-x-3 p-5 rounded-3xl rounded-bl-lg shadow-lg ${
                isDarkMode
                  ? 'bg-gradient-to-br from-slate-800/95 to-slate-850/95 text-gray-100 border border-emerald-500/30'
                  : 'bg-gradient-to-br from-white/98 to-amber-50/80 text-gray-800 border border-emerald-200/60'
              }`}
            >
              <div className="flex space-x-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full ${
                      isDarkMode ? 'bg-green-400' : 'bg-green-500'
                    }`}
                    animate={{
                      height: [8, 20, 8],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
              <span className={`text-sm font-medium ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {isDiagnosing ? T.diagnosing : T.typing}
              </span>
              <VoiceWave isActive={true} />
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatContainer;

