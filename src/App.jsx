import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Compass, Thermometer, Droplet, Wind, Image, Camera, X, Leaf, TrendingUp } from 'lucide-react';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import LanguageSelector from './components/LanguageSelector';
import FieldDataOverlay from './components/FieldDataOverlay';
import DynamicGeoResponse from './components/DynamicGeoResponse';
import SeedToGrowInput from './components/SeedToGrowInput';
import SeedSproutingLoader from './components/SeedSproutingLoader';
import { CircularProgress, MiniLineGraph, DataCard } from './components/DataVisualization';
import { RippleButton, SoilButton } from './components/ButtonEffects';

// --- Firebase Imports (Required for Canvas Environment) ---
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Global variables provided by the Canvas environment
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// --- API CONSTANTS ---
// NOTE: Must be empty string. The key is provided at runtime.
const apiKey = "AIzaSyCzRw_d-tHfbdZsDVk_zh-GfSO8Imqdijk"; 
const TEXT_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
const TTS_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

// --- MOCK DATA & TRANSLATIONS ---

const MOCK_WEATHER_DATA = {
  location: 'Andhrapradesh, India',
  latitude: 20.59,
  longitude: 78.96,
  temperature: '28°C',
  condition: 'Sunny Condition',
  humidity: '65%',
  wind: '12 km/h',
};

const TRANSLATIONS = {
  English: {
    title: 'Digital Krishi Officer',
    welcome: "Hello, Farmer! I am your Digital Krishi Officer. I can provide real-time advice on crops, weather, and government schemes (Krishi Yojana). How can I help you grow today?",
    placeholder: 'Ask about crops, soil health, schemes, or upload a picture...',
    language: 'Language',
    askButton: 'Send',
    micButton: 'Voice Input',
    clearButton: 'Clear Chat',
    typing: 'Krishi Officer is typing',
    latitude: 'Latitude',
    fieldStatus: 'Field Status',
    humidity: 'Humidity',
    temp: 'Temp',
    location: 'Location',
    error: 'An internal communication error occurred. The AI system might be temporarily unavailable.',
    footer: (userId, appId) => `User ID: ${userId} | App ID: ${appId}`,
    recording: 'Recording... Speak now',
    recordingError: "Sorry, your browser doesn't support speech recognition.",
    diagnosing: 'Diagnosing Crop Image...',
    diagnosisTitle: 'Crop Diagnosis',
    voiceIcon: 'Read aloud',
    audioError: 'Could not generate audio. Text is too long or service is unavailable.',
  },
  Telugu: {
    title: 'డిజిటల్ కృషి అధికారి',
    welcome: 'నమస్కారం రైతు సోదరా! నేను మీ డిజిటల్ కృషి అధికారిని. పంటలు, వాతావరణం, ప్రభుత్వ పథకాలపై (కృషి యోజన) నేను మీకు నిజ-సమయ సలహాలు ఇవ్వగలను. ఈ రోజు మీ వ్యవసాయంలో ఎలా సహాయపడగలను?',
    placeholder: 'పంటలు, నేల ఆరోగ్యం, పథకాల గురించి అడగండి, లేదా చిత్రాన్ని అప్‌లోడ్ చేయండి...',
    language: 'భాష',
    askButton: 'పంపండి',
    micButton: 'వాయిస్ ఇన్‌పుట్',
    clearButton: 'చాట్‌ను క్లియర్ చేయండి',
    typing: 'కృషి అధికారి టైప్ చేస్తున్నారు',
    latitude: 'అక్షాంశం',
    fieldStatus: 'క్షేత్ర స్థితి',
    humidity: 'తేమ',
    temp: 'ఉష్ణోగ్రత',
    location: 'ప్రదేశం',
    error: 'అంతర్గత కమ్యూనికేషన్ లోపం సంభవించింది. AI సిస్టమ్ తాత్కాలికంగా అందుబాటులో ఉండకపోవచ్చు.',
    footer: (userId, appId) => `యూజర్ ID: ${userId} | యాప్ ID: ${appId}`,
    recording: 'రికార్డింగ్... ఇప్పుడే మాట్లాడండి',
    recordingError: 'క్షమించండి, మీ బ్రౌజర్ వాయిస్ ఇన్‌పుట్‌కు మద్దతు ఇవ్వడం లేదు.',
    diagnosing: 'పంట చిత్రాన్ని విశ్లేషిస్తోంది...',
    diagnosisTitle: 'పంట నిర్ధారణ',
    voiceIcon: 'బిగ్గరగా చదవండి',
    audioError: 'ఆడియోను రూపొందించలేకపోయింది. టెక్స్ట్ చాలా పొడవుగా ఉంది లేదా సేవ అందుబాటులో లేదు.',
  },
  Hindi: {
    title: 'डिजिटल कृषि अधिकारी',
    welcome: 'नमस्ते किसान भाई! मैं आपका डिजिटल कृषि अधिकारी हूँ। मैं आपको फसलों, मौसम और सरकारी योजनाओं (कृषि योजना) पर वास्तविक समय की सलाह दे सकता हूँ। मैं आज आपके खेती में कैसे मदद कर सकता हूँ?',
    placeholder: 'फसलों, मिट्टी के स्वास्थ्य, योजनाओं के बारे में पूछें, या एक तस्वीर अपलोड करें...',
    language: 'भाषा',
    askButton: 'भेजें',
    micButton: 'आवाज इनपुट',
    clearButton: 'चैट साफ़ करें',
    typing: 'कृषि अधिकारी टाइप कर रहे हैं',
    latitude: 'अक्षांश',
    fieldStatus: 'खेत की स्थिति',
    humidity: 'नमी',
    temp: 'तापमान',
    location: 'स्थान',
    error: 'एक आंतरिक संचार त्रुटि हुई। AI सिस्टम अस्थायी रूप से अनुपलब्ध हो सकता है।',
    footer: (userId, appId) => `यूज़र ID: ${userId} | ऐप ID: ${appId}`,
    recording: 'रिकॉर्डिंग... अब बोलें',
    recordingError: 'क्षमा करें, आपका ब्राउज़र आवाज़ पहचान का समर्थन नहीं करता है।',
    diagnosing: 'फसल की छवि का निदान हो रहा है...',
    diagnosisTitle: 'फसल निदान',
    voiceIcon: 'जोर से पढ़ें',
    audioError: 'ऑडियो उत्पन्न नहीं किया जा सका। पाठ बहुत लंबा है या सेवा अनुपलब्ध है।',
  },
  Malayalam: {
    title: 'ഡിജിറ്റൽ കൃഷി ഓഫിസർ',
    welcome: 'നമസ്കാരം കർഷക സഹോദരാ! ഞാൻ നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി ഓഫിസറാണ്. വിളകൾ, കാലാവസ്ഥ, സർക്കാർ പദ്ധതികൾ (കൃഷി യോജന) എന്നിവയിൽ ഞാൻ നിങ്ങൾക്ക് റിയൽ-ടൈം ഉപദേശം നൽകാം. ഇന്ന് നിങ്ങളുടെ കാർഷികത്തിൽ എങ്ങനെ സഹായിക്കാനാകും?',
    placeholder: 'വിളകൾ, മണ്ണ് ആരോഗ്യം, പദ്ധതികളെക്കുറിച്ച് ചോദിക്കുക, അല്ലെങ്കിൽ ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുക...',
    language: 'ഭാഷ',
    askButton: 'അയയ്ക്കുക',
    micButton: 'വോയ്‌സ് ഇൻപുട്ട്',
    clearButton: 'ചാറ്റ് മായ്‌ക്കുക',
    typing: 'കൃഷി ഓഫിസർ ടൈപ്പ് ചെയ്യുന്നു',
    latitude: 'അക്ഷാംശം',
    fieldStatus: 'ഫീൽഡ് സ്ഥിതി',
    humidity: 'ഈർപ്പം',
    temp: 'താപനില',
    location: 'സ്ഥലം',
    error: 'ആന്തരിക ആശയവിനിമയ പിശക് സംഭവിച്ചു. AI സിസ്റ്റം താൽക്കാലികമായി ലഭ്യമല്ലാത്തതാകാം.',
    footer: (userId, appId) => `യൂസർ ID: ${userId} | ആപ്പ് ID: ${appId}`,
    recording: 'റെക്കോർഡിംഗ്... ഇപ്പോൾ സംസാരിക്കുക',
    recordingError: 'ക്ഷമിക്കുക, നിങ്ങളുടെ ബ്രൗസർ വോയ്‌സ് ഇൻപുട്ട് പിന്തുണയ്ക്കുന്നില്ല.',
    diagnosing: 'വിള ചിത്രം വിശ്ലേഷിക്കുന്നു...',
    diagnosisTitle: 'വിള നിർണ്ണയം',
    voiceIcon: 'ഉച്ചത്തിൽ വായിക്കുക',
    audioError: 'ഓഡിയോ സൃഷ്ടിക്കാനായില്ല. വാചകം വളരെ നീണ്ടതാണ് അല്ലെങ്കിൽ സേവനം ലഭ്യമല്ല.',
  },
};

const getLanguageCode = (lang) => {
  switch (lang) {
    case 'Telugu': return 'te-IN';
    case 'Hindi': return 'hi-IN';
    case 'Malayalam': return 'ml-IN';
    case 'English':
    default: return 'en-US';
  }
};

// Language Detection Function
const detectLanguage = (text) => {
  if (!text || text.trim().length === 0) return 'English';
  
  // Telugu script range: 0C00-0C7F
  const teluguRegex = /[\u0C00-\u0C7F]/;
  // Hindi/Devanagari script range: 0900-097F
  const hindiRegex = /[\u0900-\u097F]/;
  // Malayalam script range: 0D00-0D7F
  const malayalamRegex = /[\u0D00-\u0D7F]/;
  
  if (teluguRegex.test(text)) return 'Telugu';
  if (hindiRegex.test(text)) return 'Hindi';
  if (malayalamRegex.test(text)) return 'Malayalam';
  return 'English';
};

// --- AUDIO UTILITIES (Mandatory for TTS) ---

let currentAudio = null;

const base64ToArrayBuffer = (base64) => {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

// Generates a WAV file blob from 16-bit PCM audio data
const pcmToWav = (pcm16, sampleRate) => {
  const numChannels = 1;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = pcm16.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  // RIFF identifier
  view.setUint32(0, 0x52494646, false); // "RIFF"
  view.setUint32(4, 36 + dataSize, true); // file length - 8
  view.setUint32(8, 0x57415645, false); // "WAVE"
  // fmt chunk
  view.setUint32(12, 0x666d7420, false); // "fmt "
  view.setUint32(16, 16, true); // chunk size (16 for PCM)
  view.setUint16(20, 1, true); // format tag (1 for PCM)
  view.setUint16(22, numChannels, true); // channels
  view.setUint32(24, sampleRate, true); // sample rate
  view.setUint32(28, byteRate, true); // byte rate
  view.setUint16(32, blockAlign, true); // block align
  view.setUint16(34, bytesPerSample * 8, true); // bits per sample
  // data chunk
  view.setUint32(36, 0x64617461, false); // "data"
  view.setUint32(40, dataSize, true); // data size

  // Write the PCM data
  for (let i = 0; i < pcm16.length; i++) {
    view.setInt16(44 + i * 2, pcm16[i], true);
  }

  return new Blob([view], { type: 'audio/wav' });
};

/**
 * Plays the provided audio clip, ensuring any previously playing clip is stopped.
 * @param {string} audioUrl - URL of the audio (Object URL).
 * @param {Function} onFinish - Callback when playback finishes.
 */
const playAudio = (audioUrl, onFinish) => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  const audio = new Audio(audioUrl);
  audio.onended = () => {
    currentAudio = null;
    URL.revokeObjectURL(audioUrl); // Clean up the object URL
    if (onFinish) onFinish();
  };
  audio.onerror = (e) => {
    console.error("Audio playback error:", e);
    currentAudio = null;
    URL.revokeObjectURL(audioUrl);
    if (onFinish) onFinish();
  };

  currentAudio = audio;
  audio.play().catch(e => console.error("Playback failed:", e));
};

// --- MAIN APP COMPONENT ---

const App = () => {
  console.log('App component rendering...'); // Debug log
  const [language, setLanguage] = useState('English');
  const [detectedLanguage, setDetectedLanguage] = useState('English');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const [weather, setWeather] = useState(MOCK_WEATHER_DATA);
  const [time, setTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [userId, setUserId] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [base64Image, setBase64Image] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [languageLocked, setLanguageLocked] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [geoResponse, setGeoResponse] = useState(null); // For dynamic geo-response animation
  const chatContainerRef = useRef(null);
  
  // Farmer Profile State with Location
  const [farmerProfile, setFarmerProfile] = useState({
    region: '',
    cropType: '',
    farmSize: '',
    pinCode: '',
    village: '',
    latitude: null,
    longitude: null,
    isOnboarded: false
  });

  const messagesEndRef = useRef(null);
  const recognition = useRef(null);
  const audioContextRef = useRef(null);
  const imageInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const handleSendRef = useRef(null); // Ref to hold handleSend function

  // Get current translations based on selected language - memoized to prevent re-renders
  const T = useMemo(() => TRANSLATIONS[language] || TRANSLATIONS.English, [language]);

  // --- Real-Time Location Detection ---
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          
          setFarmerProfile(prev => ({
            ...prev,
            latitude: lat,
            longitude: lon
          }));

          // Reverse geocoding to get village/town name (using a free API)
          try {
            const geoResponse = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );
            const geoData = await geoResponse.json();
            
            setFarmerProfile(prev => ({
              ...prev,
              village: geoData.locality || geoData.principalSubdivision || '',
              region: geoData.principalSubdivision || geoData.countryName || 'India',
              pinCode: geoData.postcode || ''
            }));

            // Update weather with real location
            setWeather(prev => ({
              ...prev,
              location: `${geoData.locality || geoData.principalSubdivision || 'India'}, ${geoData.countryName || 'India'}`,
              latitude: lat,
              longitude: lon
            }));
          } catch (error) {
            console.error("Geocoding error:", error);
            setWeather(prev => ({
              ...prev,
              latitude: lat,
              longitude: lon,
              location: `${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E`
            }));
          }

          // TODO: Fetch real weather data (using OpenWeather API)
          // Example: fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_API_KEY&units=metric`)
          // Then update: setWeather(prev => ({ ...prev, temperature, condition, humidity, wind }))
          // For now, we use the location data to personalize responses
        },
        (error) => {
          console.error("Location access denied:", error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  }, []);

  // --- Utility: Scroll to Bottom of Chat ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading, isDiagnosing]);

  // --- Utility: Time Update ---
  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);
  
  // --- Initial Loading: Hide seed sprouting animation after completion ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 3500); // Match seed sprouting animation duration (3.5 seconds)
    return () => clearTimeout(timer);
  }, []);
  
  // --- Initialization: Set Initial Message based on Language ---
  useEffect(() => {
    setMessages([{
      id: Date.now(),
      text: T.welcome,
      isUser: false,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    }]);
  }, [language, T.welcome]); // Reset welcome message when language changes

  // --- Firebase Initialization and Auth (MANDATORY for Canvas) ---
  useEffect(() => {
    try {
        const app = initializeApp(firebaseConfig);
        getFirestore(app);
        const authInstance = getAuth(app);

        const unsubscribe = onAuthStateChanged(authInstance, async (user) => {
            if (user) {
                setUserId(user.uid);
            } else {
                if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token.length > 0) {
                    try {
                        await signInWithCustomToken(authInstance, __initial_auth_token);
                        setUserId(authInstance.currentUser?.uid || crypto.randomUUID());
                    } catch (e) {
                        console.error("Custom token sign-in failed, signing in anonymously:", e);
                        await signInAnonymously(authInstance);
                        setUserId(authInstance.currentUser?.uid || crypto.randomUUID());
                    }
                } else {
                    await signInAnonymously(authInstance);
                    setUserId(authInstance.currentUser?.uid || crypto.randomUUID());
                }
            }
        });
        return () => unsubscribe();
    } catch (e) {
        console.error("Firebase Initialization Error:", e);
    }
  }, []);

  // Track if text was manually edited to prevent voice input from overwriting manual edits
  const isManuallyEditedRef = useRef(false);
  const voiceInputStartRef = useRef('');

  // --- Voice Recognition Setup (Improved UX) ---
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false; // Capture a single utterance
      recognition.current.interimResults = true; // Use interim results to provide feedback
      // Always use the current selected language for recognition
      recognition.current.lang = getLanguageCode(language); 
      
      // Crucial: Give the farmer time to finish speaking. The default timeout is often too fast.
      // We rely on the browser's speech processing (which is much better than manual timers)
      // Setting continuous=false helps here, and we only send on a final result.

      recognition.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        // Process all results
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        // Only update if user hasn't manually edited the text
        // If manually edited, append new voice input instead of replacing
        const combinedTranscript = finalTranscript || interimTranscript;
        if (combinedTranscript) {
          if (isManuallyEditedRef.current) {
            // User has manually edited, so append the new voice input
            setInput(prev => {
              // Only append if the previous input doesn't already contain this transcript
              if (!prev.includes(combinedTranscript.trim())) {
                return prev + ' ' + combinedTranscript.trim();
              }
              return prev;
            });
          } else {
            // No manual edits, safe to replace
            setInput(combinedTranscript.trim());
          }
        }

        // If we have final results, stop recording but DON'T auto-send
        // Let user review and manually send
        if (finalTranscript) {
          setIsRecording(false);
          // Reset manual edit flag after voice input completes
          isManuallyEditedRef.current = false;
        }
      };

      recognition.current.onerror = (event) => {
        console.error('Speech recognition error', event);
        setIsRecording(false);
        isManuallyEditedRef.current = false;
        // Show user-friendly error message
        if (event.error === 'no-speech') {
          alert('No speech detected. Please try again.');
        } else if (event.error === 'not-allowed') {
          alert('Microphone access denied. Please allow microphone permissions.');
        } else {
          alert(`Speech recognition error: ${event.error}`);
        }
      };
      
      // Ensures the state is reset even on natural ending (like silence timeout)
      recognition.current.onend = () => {
        setIsRecording(false);
        isManuallyEditedRef.current = false;
        // Only auto-restart if we were actually recording
        if (recognition.current && recognition.current.continuous) {
          try {
            recognition.current.start();
          } catch (e) {
            // Ignore errors on restart attempts
          }
        }
      };
    }
  }, [language]); // Re-initialize when language changes to update 'lang' setting

  const handleMicClick = () => {
    if (!recognition.current) {
        alert(T.recordingError);
        return;
    }
    
    if (isRecording) {
        // Stop recording manually
        recognition.current.stop();
        setIsRecording(false);
        isManuallyEditedRef.current = false;
    } else {
        try {
            // Save the current input state before starting voice input
            voiceInputStartRef.current = input;
            // Reset manual edit flag when starting new voice input
            isManuallyEditedRef.current = false;
            // Clear input only if it's empty or if user wants fresh start
            // This allows voice input to start clean but also allows appending to existing text
            if (!input.trim()) {
              setInput(''); // Clear only if empty
            }
            // Use the currently selected language (not detected) for voice recognition
            // This ensures Telugu works when Telugu is selected
            const langToUse = language; // Always use selected language for voice input
            recognition.current.lang = getLanguageCode(langToUse);
            recognition.current.start();
            setIsRecording(true);
            console.log('Voice recognition started with language:', langToUse, 'Code:', getLanguageCode(langToUse));
        } catch (e) {
            console.error("Error starting recognition:", e);
            setIsRecording(false);
            isManuallyEditedRef.current = false;
            if (e.name === 'InvalidStateError') {
                alert('Voice recognition is already active. Please wait.');
            } else {
                alert(`Failed to start voice recognition: ${e.message}`);
            }
        }
    }
  };
  
  // --- Image Upload Logic ---
  const arrayBufferToBase64 = (buffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (!file) {
      setBase64Image(null);
      setImagePreviewUrl(null);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
      const base64Data = arrayBufferToBase64(e.target.result);
      const mimeType = file.type;
      setBase64Image({ data: base64Data, mimeType });
      setImagePreviewUrl(URL.createObjectURL(file));
    };
    reader.readAsArrayBuffer(file);
  };
  
  const handleImageDiagnosis = useCallback(async () => {
    const currentImage = base64Image;
    const currentPreview = imagePreviewUrl;
    
    if (!currentImage || isDiagnosing) return;

    const userMessage = {
      id: Date.now(),
      text: T.diagnosisTitle,
      image: currentPreview,
      isUser: true,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(currentMsgs => [...currentMsgs, userMessage]);
    setIsDiagnosing(true);
    setBase64Image(null);
    setImagePreviewUrl(null);

    const lang = languageLocked ? language : (detectedLanguage || language);
    const prompt = `Analyze this crop/plant image and identify any disease, pest, or nutrient deficiency. Provide clear, structured advice with numbered steps. Respond in ${lang}.`;

    const systemPrompt = `You are an expert Agricultural Diagnostic AI Assistant (Digital Krishi Officer).

CRITICAL FORMATTING RULES:
1. Keep response concise - maximum 150 words
2. Use minimal emojis - only when they add meaningful context
3. First identify the issue/problem clearly (disease, pest, deficiency, etc.)
4. Identify the plant/crop species if possible
5. Structure with clear paragraphs and numbered steps (1. 2. 3.)
6. Provide quick, actionable solutions
7. Give region-specific advice when relevant
8. Use simple, clear language farmers can understand
9. ALWAYS respond in ${lang} language (CRITICAL: stay consistent)
10. Format with proper line breaks and spacing for readability

RESPONSE FORMAT:
**Plant:** [species name if identified]

**Issue:** [problem/disease/deficiency]

**Recommended Actions:**
1. [Action 1]
2. [Action 2]
3. [Action 3]

**Prevention:** [tip]

**Note:** [optional regional advice]

Total: 100-150 words only`;

    const payload = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            mimeType: currentImage.mimeType,
                            data: currentImage.data
                        }
                    }
                ]
            }
        ],
        systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    try {
        const result = await withBackoff(() => fetch(TEXT_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(res => res.json()));
        
        const aiText = result?.candidates?.[0]?.content?.parts?.[0]?.text || T.error;

        const aiResponse = {
            id: Date.now() + 1,
            text: aiText,
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(currentMsgs => [...currentMsgs, aiResponse]);

    } catch (error) {
        console.error("Image Analysis API call failed:", error);
        const errorMessage = {
            id: Date.now() + 1,
            text: T.error,
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            isError: true,
        };
        setMessages(currentMsgs => [...currentMsgs, errorMessage]);
    } finally {
        setIsDiagnosing(false);
    }
  }, [base64Image, isDiagnosing, imagePreviewUrl, language, T]); // Added T to dependency array

  // --- Utility: Exponential Backoff for API calls ---
  const withBackoff = async (fn, maxRetries = 5) => {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === maxRetries - 1) throw error;
            const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
  };

  // --- TTS Generation and Playback ---
  const handleReadAloud = async (text, msgId) => {
    if (!text) return;
    
    // Stop any currently playing audio
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }

    // Temporarily set the message as playing/loading
    setMessages(msgs => msgs.map(msg => 
      msg.id === msgId ? { ...msg, isPlayingAudio: true } : msg
    ));
    
    // Use 'Kore' as a reliable, firm voice for the officer
    const ttsPayload = {
      contents: [{ parts: [{ text: text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" }
          }
        }
      }
    };

    try {
        const response = await withBackoff(() => fetch(TTS_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ttsPayload)
        }).then(res => res.json()));

        const part = response?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType;

        if (audioData && mimeType && mimeType.startsWith("audio/L16")) {
            const sampleRateMatch = mimeType.match(/rate=(\d+)/);
            const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1], 10) : 24000;

            const pcmData = base64ToArrayBuffer(audioData);
            const pcm16 = new Int16Array(pcmData);
            const wavBlob = pcmToWav(pcm16, sampleRate);
            const audioUrl = URL.createObjectURL(wavBlob);
            
            playAudio(audioUrl, () => {
                // Reset state when audio finishes
                setMessages(msgs => msgs.map(msg => 
                    msg.id === msgId ? { ...msg, isPlayingAudio: false } : msg
                ));
            });

        } else {
            throw new Error("Invalid audio data received.");
        }
    } catch (error) {
        console.error("TTS generation failed:", error);
        alert(T.audioError);
    } finally {
        // If error, reset the loading state
        setMessages(msgs => msgs.map(msg => 
            msg.id === msgId ? { ...msg, isPlayingAudio: false } : msg
        ));
    }
  };

  // --- Gemini API Call Function (optimized - only sends latest message + context) ---
  const fetchAiResponse = async (userPrompt, userLanguage = 'English') => {
    const apiUrl = TEXT_API_URL;
    // Language Lock System: Use locked language if set, otherwise detected language
    const lang = languageLocked ? language : (detectedLanguage || userLanguage || language);

    const systemPrompt = `You are a Digital Krishi Officer - an expert agricultural AI assistant helping farmers across India.

CRITICAL FORMATTING RULES:
1. Keep responses SHORT with bullet points - maximum 120 words
2. Format responses as numbered points (1. 2. 3.) or bullet points (•)
3. Each response should have 3-5 key points maximum
4. NO long paragraphs - use short, actionable statements
5. Use this format:
   **Issue:** [brief problem description]
   1. [Solution point 1 - one concise sentence]
   2. [Solution point 2 - one concise sentence]
   3. [Solution point 3 - one concise sentence]
   **Prevention:** [one tip]
6. Be precise and actionable - tell farmers exactly what to do
7. Provide region-specific advice when possible
8. Keep language simple and clear - farmer-friendly
9. ALWAYS respond in ${lang} language (CRITICAL: stay consistent)
10. NO emojis - keep it professional and clean
11. If location/sector is mentioned (e.g., "Sector A3"), emphasize the location in your response

RESPONSE FORMAT:
**Issue:** [one line problem identification]
1. [Action item 1 - maximum one sentence]
2. [Action item 2 - maximum one sentence]
3. [Action item 3 - maximum one sentence]
**Prevention:** [one preventive tip]

Keep total under 120 words. Be extremely concise!

CONTEXT: 
- Location: ${farmerProfile.village || farmerProfile.region || 'India'}
- Region: ${farmerProfile.region || 'India'}
- Crop: ${farmerProfile.cropType || 'various crops'}
- Farm Size: ${farmerProfile.farmSize || 'not specified'}
- Pin Code: ${farmerProfile.pinCode || 'N/A'}
- Coordinates: ${farmerProfile.latitude ? `${farmerProfile.latitude.toFixed(2)}, ${farmerProfile.longitude.toFixed(2)}` : 'N/A'}`;

    // Smart Prompt Optimization: Only send latest message, not full history
    const payload = {
        contents: [{ parts: [{ text: userPrompt }] }],
        tools: [{ "google_search": {} }], 
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
    };

    const fetchFn = async () => {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }
        return response.json();
    };

    return withBackoff(fetchFn);
  };

  // Camera Functions
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, // Use back camera
        audio: false 
      });
      setCameraStream(stream);
      setShowCamera(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Camera access error:", error);
      alert("Camera access denied. Please allow camera permissions.");
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setShowCamera(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      canvas.toBlob((blob) => {
        const reader = new FileReader();
        reader.onload = function(e) {
          const base64Data = arrayBufferToBase64(e.target.result);
          setBase64Image({ data: base64Data, mimeType: 'image/jpeg' });
          setImagePreviewUrl(canvas.toDataURL('image/jpeg'));
          stopCamera();
        };
        reader.readAsArrayBuffer(blob);
      }, 'image/jpeg', 0.9);
    }
  };

  // Language detection on input change
  useEffect(() => {
    if (input.trim()) {
      const detected = detectLanguage(input);
      setDetectedLanguage(detected);
      // Optionally update UI language if user wants auto-switch
    }
  }, [input]);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  // --- Core Message Sending Logic ---
  const handleSend = useCallback(async (textOverride = null) => {
    const textToSend = textOverride || input.trim();
    if (textToSend === '' || isLoading || isDiagnosing) return;

    // Language Lock System: If language is locked, don't change it
    if (!languageLocked) {
      const userLang = detectLanguage(textToSend);
      setDetectedLanguage(userLang);
    }

    // Check if message contains location/sector reference for geo-response
    const locationMatch = textToSend.match(/(?:sector|field|location)\s*([A-Z]?\d+)/i);
    let currentGeoResponse = null;
    if (locationMatch) {
      const sector = locationMatch[1];
      const col = parseInt(sector.replace(/[A-Z]/g, '')) - 1 || 0;
      const row = sector.charCodeAt(0) - 65 || 0;
      const geoPoint = {
        x: 20 + (col % 8) * 10,
        y: 15 + (row % 6) * 12,
      };
      
      currentGeoResponse = {
        fromPosition: { x: 50, y: 90 },
        toPosition: geoPoint,
        data: { location: `Sector ${sector}`, value: '--', label: 'Analyzing...' },
      };
      setGeoResponse(currentGeoResponse);
    }

    const userMessage = {
      id: Date.now(),
      text: textToSend,
      isUser: true,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(currentMsgs => [...currentMsgs, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const result = await fetchAiResponse(userMessage.text, languageLocked ? language : detectedLanguage);
        const candidate = result.candidates?.[0];
        let aiText = T.error;

        if (candidate && candidate.content?.parts?.[0]?.text) {
            aiText = candidate.content.parts[0].text;
        }

        // Update geo-response with actual data if available
        if (currentGeoResponse) {
          const dataMatch = aiText.match(/(\d+(?:\.\d+)?)\s*(?:%|°C|mm|kg)/);
          if (dataMatch) {
            setGeoResponse({
              ...currentGeoResponse,
              data: {
                location: `Sector ${locationMatch[1]}`,
                value: dataMatch[0],
                label: 'Current Reading',
              },
            });
          }
        }

        const aiResponse = {
            id: Date.now() + 1,
            text: aiText,
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        };
        
        setMessages(currentMsgs => [...currentMsgs, aiResponse]);

    } catch (error) {
        console.error("Gemini API call failed:", error);
        const errorMessage = {
            id: Date.now() + 1,
            text: T.error,
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            isError: true,
        };
        setMessages(currentMsgs => [...currentMsgs, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  }, [input, isLoading, isDiagnosing, languageLocked, language, detectedLanguage, T.error, geoResponse]);

  // Update ref whenever handleSend changes
  useEffect(() => {
    handleSendRef.current = handleSend;
  }, [handleSend]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  // --- Theming Variables ---
  const theme = {
    bg: isDarkMode ? 'bg-gray-950' : 'bg-green-50',
    chatContainer: isDarkMode ? 'rgba(27, 40, 36, 0.4)' : 'rgba(255, 255, 255, 0.7)',
    headerBg: isDarkMode ? 'bg-green-700/50' : 'bg-green-600',
    headerText: isDarkMode ? 'text-white' : 'text-white',
    dashBg: isDarkMode ? 'rgba(50, 75, 59, 0.5)' : 'bg-green-100',
    dashText: isDarkMode ? 'text-white' : 'text-gray-900',
    dashCardBg: isDarkMode ? 'bg-green-700/50' : 'bg-green-500',
    inputText: isDarkMode ? 'text-white' : 'text-gray-900',
    inputBg: isDarkMode ? 'bg-gray-700/70' : 'bg-white',
    placeholder: isDarkMode ? 'placeholder-gray-400' : 'placeholder-gray-600',
    micBg: isDarkMode ? 'bg-gray-700 text-green-500 hover:bg-gray-600' : 'bg-gray-200 text-green-600 hover:bg-gray-300',
    errorBg: isDarkMode ? 'bg-red-800' : 'bg-red-100',
    errorText: isDarkMode ? 'text-white' : 'text-red-800',
    footerBg: isDarkMode ? 'bg-gray-800/80' : 'bg-gray-200',
    footerText: isDarkMode ? 'text-gray-500' : 'text-gray-600',
    scrollbarThumb: isDarkMode ? '#374151' : '#b1d4a0', // Gray-700 or Light Green
  };


  const weatherCards = [
    { 
      icon: <Compass className={`w-5 h-5 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />, 
      label: `${weather.latitude}°N`, 
      value: T.latitude,
      data: { type: 'location' }
    },
    { 
      icon: <Leaf className={`w-5 h-5 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />, 
      label: weather.condition, 
      value: T.fieldStatus,
      data: { type: 'condition' }
    },
    { 
      icon: <Droplet className={`w-5 h-5 ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />, 
      label: weather.humidity, 
      value: T.humidity,
      data: { type: 'humidity', percentage: parseInt(weather.humidity) || 65 }
    },
    { 
      icon: <Thermometer className={`w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />, 
      label: weather.temperature, 
      value: T.temp,
      data: { type: 'temperature', value: parseInt(weather.temperature) || 28 }
    },
  ];



  // Show initial loading screen
  if (isInitialLoading) {
    return <SeedSproutingLoader isDarkMode={isDarkMode} />;
  }

              return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900' : 'bg-gradient-to-br from-amber-50 via-emerald-50 to-cyan-50'} ${isDarkMode ? 'text-gray-100' : 'text-gray-900'} flex items-center justify-center p-0 sm:p-4 font-sans safe-area-inset relative overflow-hidden`}>
      {/* Field Data Overlay - The main visual metaphor */}
      <FieldDataOverlay 
        isDarkMode={isDarkMode}
        activeGeoPoint={geoResponse?.toPosition}
      />
      
      {/* Dynamic Geo-Response Animation */}
      {geoResponse && (
        <DynamicGeoResponse
          fromPosition={geoResponse.fromPosition}
          toPosition={geoResponse.toPosition}
          data={geoResponse.data}
          onComplete={() => setGeoResponse(null)}
          isDarkMode={isDarkMode}
        />
      )}
      
      {/* --- Main App Container (Glassmorphism) --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-5xl rounded-none sm:rounded-3xl shadow-2xl flex flex-col h-screen sm:h-[92vh] max-h-screen overflow-hidden border-0 sm:border transition-all duration-500"
        style={{
          backdropFilter: 'blur(20px) saturate(180%)',
          backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.95)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderColor: isDarkMode ? 'rgba(16, 185, 129, 0.4)' : 'rgba(16, 185, 129, 0.3)',
          boxShadow: isDarkMode 
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(16, 185, 129, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)' 
            : '0 25px 50px -12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(16, 185, 129, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        }}
      >
        {/* Header Component */}
        <div className="flex-shrink-0">
          <Header
            title={T.title}
            isDarkMode={isDarkMode}
            onThemeToggle={() => setIsDarkMode(!isDarkMode)}
            language={language}
          />
          {/* Language Selector below header */}
          <div className={`px-4 py-2 ${isDarkMode ? 'bg-gray-900/50' : 'bg-white/50'} border-b ${isDarkMode ? 'border-gray-700/50' : 'border-gray-200/50'} backdrop-blur-sm`}>
            <LanguageSelector
              language={language}
              onLanguageChange={(lang) => {
                setLanguage(lang);
                setLanguageLocked(true);
                setDetectedLanguage(lang);
                }}
              translations={TRANSLATIONS}
              languageLocked={languageLocked}
              onToggleLock={() => setLanguageLocked(!languageLocked)}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>

        {/* --- Weather Dashboard (Glassmorphism) --- */}
        <div 
          className={`p-4 sm:p-6 shadow-lg border-b transition-all duration-500 flex-shrink-0 relative overflow-hidden`}
          style={{
            backdropFilter: 'blur(10px) saturate(150%)',
            WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            backgroundColor: isDarkMode ? 'rgba(31, 41, 55, 0.6)' : 'rgba(243, 244, 246, 0.8)',
            borderColor: isDarkMode ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.15)',
          }}
        >
            <div className="flex justify-between items-center text-sm sm:text-base font-semibold mb-4 border-b pb-3" style={{ borderColor: isDarkMode ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.15)' }}>
                <div className={`flex items-center space-x-2 min-w-0 flex-1 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>
                    <Compass className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                    <span className="truncate text-sm sm:text-base font-bold">{weather.location}</span>
                </div>
                <div className={`font-mono text-sm sm:text-base font-bold flex-shrink-0 ml-2 ${isDarkMode ? 'text-green-300' : 'text-green-600'}`}>{time}</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
                {weatherCards.map((card, index) => (
                    <SoilButton
                      key={index}
                      className={`flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl transition-all duration-300 ${isDarkMode ? 'bg-gradient-to-br from-slate-800/80 to-emerald-900/60 hover:from-slate-700/90 hover:to-emerald-800/70 text-white border border-emerald-500/30' : 'bg-gradient-to-br from-white/90 to-emerald-50/80 hover:from-emerald-50 hover:to-emerald-100 text-gray-800 border border-emerald-200/60'} shadow-lg backdrop-blur-sm`}
                    >
                        <div className="mb-2">{card.icon}</div>
                        {card.data?.percentage ? (
                          <CircularProgress 
                            value={card.data.percentage} 
                            label={card.value}
                            color={card.data.type === 'humidity' ? 'cyan' : 'emerald'}
                            isDarkMode={isDarkMode}
                          />
                        ) : (
                          <>
                            <div className={`text-base sm:text-xl font-bold mt-1 leading-tight ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{card.label}</div>
                            <div className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-emerald-200' : 'text-emerald-600'} font-medium`}>{card.value}</div>
                          </>
                        )}
                    </SoilButton>
                ))}
            </div>
        </div>

        {/* Chat Container Component */}
        <div ref={chatContainerRef} className="relative flex-1">
          <ChatContainer
            messages={messages}
            isLoading={isLoading}
            isDiagnosing={isDiagnosing}
            isDarkMode={isDarkMode}
            onReadAloud={handleReadAloud}
            T={T}
            messagesEndRef={messagesEndRef}
          />
        </div>
        
        {/* Scrollbar and Animation Styles */}
        <style jsx="true">{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 15s linear infinite;
          }
          @keyframes bounce-dot {
            0%, 100% { transform: translateY(0); opacity: 0.7; }
            50% { transform: translateY(-6px); opacity: 1; }
          }
          .animate-bounce-dot {
            animation: bounce-dot 1.4s ease-in-out infinite;
          }
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-shimmer {
            animation: shimmer 3s ease-in-out infinite;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          @media (min-width: 640px) {
            .custom-scrollbar::-webkit-scrollbar {
              width: 8px;
            }
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: ${theme.scrollbarThumb};
            border-radius: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background-color: transparent;
          }
          .mic-active {
            box-shadow: 0 0 15px rgba(239, 68, 68, 0.8), 0 0 5px rgba(239, 68, 68, 1); /* Tailwind red-500 shadow */
          }
          /* Safe area insets for mobile devices */
          .safe-area-inset {
            padding-left: env(safe-area-inset-left);
            padding-right: env(safe-area-inset-right);
          }
          .safe-area-bottom {
            padding-bottom: env(safe-area-inset-bottom);
          }
        `}</style>

        {/* Camera Modal */}
        {showCamera && (
          <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-black rounded-lg overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-auto"
                style={{ transform: 'scaleX(-1)' }} // Mirror effect
              />
              <canvas ref={canvasRef} className="hidden" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={stopCamera}
                    className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <button
                    onClick={capturePhoto}
                    className="p-4 bg-white rounded-full hover:bg-gray-200 transition shadow-lg"
                  >
                    <div className="w-12 h-12 border-4 border-gray-800 rounded-full"></div>
                  </button>
                  <div className="w-16"></div> {/* Spacer */}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Language Indicator - only show if not locked */}
        {!languageLocked && detectedLanguage !== language && input.trim() && (
          <div className="absolute bottom-16 left-2 sm:left-4 bg-blue-600/90 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1 z-20 shadow-lg">
            <span>🌐 {detectedLanguage}</span>
            <button
              onClick={() => {
                setLanguage(detectedLanguage);
                setLanguageLocked(true);
              }}
              className="underline hover:no-underline font-semibold"
            >
              Switch & Lock
            </button>
          </div>
        )}

        {/* --- Input Bar (Seed-to-Grow) --- */}
        <div 
          className={`relative p-4 sm:p-5 border-t flex items-center gap-3 sm:gap-4 flex-shrink-0 safe-area-bottom`}
          style={{
            backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(254, 243, 199, 0.95)',
            borderColor: isDarkMode ? 'rgba(16, 185, 129, 0.3)' : 'rgba(146, 64, 14, 0.2)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {isRecording && (
              <div className={`absolute left-0 right-0 -top-12 sm:-top-14 text-center text-xs sm:text-sm font-semibold animate-pulse ${isDarkMode ? 'text-emerald-300 bg-slate-950/95' : 'text-emerald-700 bg-amber-50/95'} rounded-xl py-2.5 px-4 z-10 shadow-xl border ${isDarkMode ? 'border-emerald-500/40' : 'border-emerald-600/40'} backdrop-blur-sm`}>
                  🎤 {T.recording}
              </div>
          )}
          
          {/* Hidden File Input */}
          <input
            ref={imageInputRef}
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={handleImageSelect}
          />

          {/* Seed-to-Grow Input Component */}
          <SeedToGrowInput
            value={base64Image ? T.diagnosisTitle : input}
            onChange={(e) => { 
              if (!base64Image) {
                const newValue = e.target.value;
                
                // If user is typing/editing (any change to input), mark as manual edit
                // This allows backspace to work freely
                if (!isRecording) {
                  // Not recording - any change is manual
                  isManuallyEditedRef.current = true;
                } else {
                  // Recording - check if change matches voice input pattern
                  // If user typed something different or deleted text, it's manual
                  if (newValue.length < input.length || 
                      (newValue !== input && !input.includes(newValue) && !newValue.includes(input))) {
                    isManuallyEditedRef.current = true;
                  }
                }
                
                requestAnimationFrame(() => {
                  setInput(newValue);
                });
              }
            }}
            onSend={() => {
              if (base64Image) {
                handleImageDiagnosis();
              } else {
                handleSend();
              }
            }}
            onVoiceClick={handleMicClick}
            onImageClick={() => imageInputRef.current?.click()}
            onCameraClick={startCamera}
            isRecording={isRecording}
            isLoading={isLoading || isDiagnosing}
            placeholder={base64Image ? T.diagnosisTitle : T.placeholder}
            base64Image={base64Image}
            isDarkMode={isDarkMode}
          />

        </div>
        
        {/* --- Footer / Attribution --- */}
        <div className={`text-center text-[10px] sm:text-xs p-1.5 sm:p-2 border-t border-gray-700/50 ${theme.footerBg} ${theme.footerText} flex-shrink-0`}>
            {T.footer(userId || 'Authenticating...', appId)}
        </div>
      </motion.div>
    </div>
  );
};

export default App;
