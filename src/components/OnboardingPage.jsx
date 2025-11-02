import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Camera, Image as ImageIcon, MessageSquare, Globe, Sparkles, ArrowRight, Leaf } from 'lucide-react';

const OnboardingPage = ({ 
  language, 
  onLanguageChange, 
  translations, 
  onContinue, 
  isDarkMode 
}) => {
  const T = translations[language] || translations.English;

  const features = [
    {
      icon: Mic,
      title: {
        English: 'Voice Input',
        Telugu: 'వాయిస్ ఇన్‌పుట్',
        Hindi: 'आवाज इनपुट',
        Malayalam: 'വോയ്‌സ് ഇൻപുട്ട്',
      },
      description: {
        English: 'Click the microphone button and speak your question. The text will appear in the input field.',
        Telugu: 'మైక్రోఫోన్ బటన్‌ను క్లిక్ చేసి మీ ప్రశ్నను మాట్లాడండి. టెక్స్ట్ ఇన్‌పుట్ ఫీల్డ్‌లో కనిపిస్తుంది.',
        Hindi: 'माइक्रोफोन बटन पर क्लिक करें और अपना प्रश्न बोलें। टेक्स्ट इनपुट फ़ील्ड में दिखाई देगा।',
        Malayalam: 'മൈക്രോഫോൺ ബട്ടൺ ക്ലിക്ക് ചെയ്ത് നിങ്ങളുടെ ചോദ്യം സംസാരിക്കുക. ടെക്സ്റ്റ് ഇൻപുട്ട് ഫീൽഡിൽ പ്രദർശിപ്പിക്കും.',
      },
      color: 'emerald',
    },
    {
      icon: Camera,
      title: {
        English: 'Camera Capture',
        Telugu: 'కెమెరా క్యాప్చర్',
        Hindi: 'कैमरा कैप्चर',
        Malayalam: 'ക്യാമറ കാപ്ചർ',
      },
      description: {
        English: 'Take a photo directly from your device camera for instant crop diagnosis.',
        Telugu: 'తక్షణ పంట నిర్ధారణ కోసం మీ పరికరం కెమెరా నుండి నేరుగా ఫోటో తీసుకోండి.',
        Hindi: 'तत्काल फसल निदान के लिए अपने डिवाइस कैमरे से सीधे फोटो लें।',
        Malayalam: 'മൊബൈൽ ക്യാമറയിൽ നിന്ന് നേരിട്ട് ഫോട്ടോ എടുത്ത് പടനിരുപയോഗം വിശ്ലേഷിക്കുക.',
      },
      color: 'blue',
    },
    {
      icon: ImageIcon,
      title: {
        English: 'Image Upload',
        Telugu: 'చిత్రం అప్‌లోడ్',
        Hindi: 'छवि अपलोड',
        Malayalam: 'ചിത്രം അപ്‌ലോഡ് ചെയ്യുക',
      },
      description: {
        English: 'Upload an existing image from your gallery to diagnose crop diseases or pests.',
        Telugu: 'పంట వ్యాధులు లేదా కీటకాలను నిర్ధారించడానికి మీ గ్యాలరీ నుండి ప్రస్తుత చిత్రాన్ని అప్‌లోడ్ చేయండి.',
        Hindi: 'फसल रोग या कीटों का निदान करने के लिए अपनी गैलरी से एक मौजूदा छवि अपलोड करें।',
        Malayalam: 'വിള രോഗങ്ങൾ അല്ലെങ്കിൽ കീടങ്ങൾ വിശ്ലേഷിക്കാൻ നിങ്ങളുടെ ഗാലറിയിൽ നിന്ന് ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.',
      },
      color: 'purple',
    },
    {
      icon: MessageSquare,
      title: {
        English: 'Chat Assistant',
        Telugu: 'చాట్ అసిస్టెంట్',
        Hindi: 'चैट सहायक',
        Malayalam: 'ചാറ്റ് അസിസ്റ്റന്റ്',
      },
      description: {
        English: 'Ask questions about crops, weather, soil health, or government schemes. Get instant expert advice.',
        Telugu: 'పంటలు, వాతావరణం, నేల ఆరోగ్యం లేదా ప్రభుత్వ పథకాల గురించి ప్రశ్నలు అడగండి. తక్షణ నిపుణుల సలహాలు పొందండి.',
        Hindi: 'फसलों, मौसम, मिट्टी के स्वास्थ्य या सरकारी योजनाओं के बारे में प्रश्न पूछें। तत्काल विशेषज्ञ सलाह प्राप्त करें।',
        Malayalam: 'വിളകൾ, കാലാവസ്ഥ, മണ്ണിന്റെ ആരോഗ്യം അല്ലെങ്കിൽ സർക്കാർ പദ്ധതികൾ എന്നിവയെക്കുറിച്ച് ചോദ്യങ്ങൾ ചോദിക്കുക. നിമിഷനേരത്തെ വിദഗ്ധ ഉപദേശം നേടുക.',
      },
      color: 'cyan',
    },
  ];

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900' 
        : 'bg-gradient-to-br from-amber-50 via-emerald-50 to-cyan-50'
    }`}>
      {/* Animated background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${
              isDarkMode ? 'bg-emerald-400' : 'bg-emerald-600'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`relative w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden ${
          isDarkMode
            ? 'bg-slate-800/95 backdrop-blur-xl border border-emerald-500/30'
            : 'bg-white/95 backdrop-blur-xl border border-emerald-200/50'
        }`}
      >
        {/* Header */}
        <div className={`relative p-6 sm:p-8 ${
          isDarkMode 
            ? 'bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900' 
            : 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600'
        }`}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center space-x-4"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Leaf className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {T.title || 'Digital Krishi Officer'}
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-4 text-emerald-100 text-lg"
          >
            {language === 'English' && 'Welcome! Let\'s get you started'}
            {language === 'Telugu' && 'స్వాగతం! మీకు ప్రారంభించడానికి సహాయం చేయండి'}
            {language === 'Hindi' && 'स्वागत है! आइए शुरुआत करें'}
            {language === 'Malayalam' && 'സ്വാഗതം! നമുക്ക് ആരംഭിക്കാം'}
          </motion.p>
        </div>

        {/* Language Selection */}
        <div className={`p-6 sm:p-8 border-b ${
          isDarkMode ? 'border-emerald-500/20' : 'border-emerald-200/30'
        }`}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3">
              <Globe className={`w-6 h-6 ${
                isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
              }`} />
              <label className={`text-xl font-bold ${
                isDarkMode ? 'text-gray-100' : 'text-gray-900'
              }`}>
                {language === 'English' && 'Select Your Language'}
                {language === 'Telugu' && 'మీ భాషను ఎంచుకోండి'}
                {language === 'Hindi' && 'अपनी भाषा चुनें'}
                {language === 'Malayalam' && 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക'}
              </label>
            </div>
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className={`w-full px-6 py-4 rounded-xl text-lg font-semibold transition-all duration-200 ${
                isDarkMode
                  ? 'bg-slate-700/80 text-white border-2 border-emerald-500/50 hover:border-emerald-400 focus:border-emerald-400'
                  : 'bg-white text-gray-900 border-2 border-emerald-300 hover:border-emerald-500 focus:border-emerald-500'
              } focus:outline-none focus:ring-4 focus:ring-emerald-500/20 cursor-pointer`}
            >
              {Object.keys(translations).map((lang) => (
                <option key={lang} value={lang}>
                  {translations[lang].language || lang}
                </option>
              ))}
            </select>
          </motion.div>
        </div>

        {/* Features Guide */}
        <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto custom-scrollbar">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={`text-2xl font-bold mb-6 flex items-center space-x-2 ${
              isDarkMode ? 'text-gray-100' : 'text-gray-900'
            }`}
          >
            <Sparkles className={`w-6 h-6 ${
              isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
            }`} />
            <span>
              {language === 'English' && 'How to Use'}
              {language === 'Telugu' && 'ఎలా ఉపయోగించాలి'}
              {language === 'Hindi' && 'कैसे उपयोग करें'}
              {language === 'Malayalam' && 'എങ്ങനെ ഉപയോഗിക്കാം'}
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className={`p-5 rounded-2xl border-2 transition-all duration-300 ${
                    isDarkMode
                      ? 'bg-slate-700/50 border-emerald-500/30 hover:border-emerald-400/50'
                      : 'bg-emerald-50/80 border-emerald-200/50 hover:border-emerald-300/70'
                  } hover:shadow-lg`}
                >
                  <div className="flex items-start space-x-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`p-3 rounded-xl ${
                        feature.color === 'emerald' && (isDarkMode ? 'bg-emerald-600/30' : 'bg-emerald-100')
                      } ${
                        feature.color === 'blue' && (isDarkMode ? 'bg-blue-600/30' : 'bg-blue-100')
                      } ${
                        feature.color === 'purple' && (isDarkMode ? 'bg-purple-600/30' : 'bg-purple-100')
                      } ${
                        feature.color === 'cyan' && (isDarkMode ? 'bg-cyan-600/30' : 'bg-cyan-100')
                      }`}
                    >
                      <IconComponent className={`w-6 h-6 ${
                        feature.color === 'emerald' && (isDarkMode ? 'text-emerald-400' : 'text-emerald-600')
                      } ${
                        feature.color === 'blue' && (isDarkMode ? 'text-blue-400' : 'text-blue-600')
                      } ${
                        feature.color === 'purple' && (isDarkMode ? 'text-purple-400' : 'text-purple-600')
                      } ${
                        feature.color === 'cyan' && (isDarkMode ? 'text-cyan-400' : 'text-cyan-600')
                      }`} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className={`font-bold text-lg mb-2 ${
                        isDarkMode ? 'text-gray-100' : 'text-gray-900'
                      }`}>
                        {feature.title[language] || feature.title.English}
                      </h3>
                      <p className={`text-sm leading-relaxed ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {feature.description[language] || feature.description.English}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Continue Button */}
        <div className={`p-6 sm:p-8 border-t ${
          isDarkMode ? 'border-emerald-500/20 bg-slate-800/50' : 'border-emerald-200/30 bg-emerald-50/50'
        }`}>
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className={`w-full py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3 ${
              isDarkMode
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:from-emerald-500 hover:to-emerald-400 shadow-lg shadow-emerald-500/30'
                : 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 shadow-lg shadow-emerald-500/20'
            }`}
          >
            <span>
              {language === 'English' && 'Get Started'}
              {language === 'Telugu' && 'ప్రారంభించండి'}
              {language === 'Hindi' && 'शुरू करें'}
              {language === 'Malayalam' && 'ആരംഭിക്കുക'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default OnboardingPage;


