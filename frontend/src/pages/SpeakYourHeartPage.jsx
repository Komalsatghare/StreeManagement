import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, ArrowLeft, MessageCircle, Heart } from 'lucide-react';
import { reframeNegative } from '../utils/reframeNegative';

const SpeechRecognitionAPI =
  typeof window !== 'undefined' &&
  (window.SpeechRecognition || window.webkitSpeechRecognition);

export default function SpeakYourHeartPage() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [reframedText, setReframedText] = useState('');
  const [status, setStatus] = useState('idle'); // idle | listening | processing | done
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');

  useEffect(() => {
    if (!SpeechRecognitionAPI) return;

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript;
        }
      }
      if (final) {
        const next = (transcriptRef.current + ' ' + final).trim();
        transcriptRef.current = next;
        setTranscript(next);
      }
    };

    recognition.onerror = (event) => {
      if (event.error !== 'no-speech') {
        setStatus('idle');
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    return () => {
      try {
        recognition.abort();
      } catch (_) {}
    };
  }, []);

  const startListening = () => {
    if (!SpeechRecognitionAPI) {
      setReframedText("Your browser doesn't support voice input. Try typing in a future version.");
      setStatus('done');
      return;
    }
    transcriptRef.current = '';
    setTranscript('');
    setReframedText('');
    setStatus('listening');
    setIsListening(true);
    try {
      recognitionRef.current.start();
    } catch (e) {
      setStatus('idle');
      setIsListening(false);
    }
  };

  const handleDoneSpeaking = () => {
    if (!isListening) return;
    if (!SpeechRecognitionAPI || !recognitionRef.current) {
      setReframedText("It's okay. Whenever you're ready, say what's on your mind.");
      setStatus('done');
      return;
    }
    try {
      recognitionRef.current.stop();
    } catch (_) {}
    setIsListening(false);
    setStatus('processing');
    // Use ref so we have the latest transcript after recognition flushes
    setTimeout(() => {
      const text = transcriptRef.current.trim();
      const reframed = text ? reframeNegative(text) : "It's okay. Whenever you're ready, say what's on your mind. You're safe here.";
      setReframedText(reframed);
      setStatus('done');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 font-sans antialiased">
      <div className="border-b border-slate-200/70 bg-white/90 backdrop-blur-xl sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-4 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 mb-6">
            <MessageCircle className="h-7 w-7" aria-hidden />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Speak your heart
          </h1>
          <p className="mt-2 text-slate-600">
            Tell me your insecurities. Say it out loud—you're safe here.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-10 flex flex-col items-center"
        >
          {status === 'idle' && (
            <>
              <p className="text-slate-500 text-sm mb-6">
                Click the microphone and say what's weighing on you.
              </p>
              <motion.button
                type="button"
                onClick={startListening}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/40 transition-shadow"
                aria-label="Start speaking"
              >
                <Mic className="h-10 w-10" />
              </motion.button>
              <span className="mt-3 text-sm text-slate-500">Tap to speak</span>
            </>
          )}

          {status === 'listening' && (
            <>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-500 text-white"
              >
                <Mic className="h-10 w-10" />
              </motion.div>
              <p className="mt-4 text-rose-600 font-medium">Listening… say what you feel.</p>
              {transcript && (
                <p className="mt-2 text-slate-600 text-sm max-w-md">"{transcript}"</p>
              )}
              <motion.button
                type="button"
                onClick={handleDoneSpeaking}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 rounded-full bg-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-300 transition-colors"
              >
                I'm done speaking
              </motion.button>
            </>
          )}

          {status === 'processing' && (
            <p className="text-slate-500">Turning your words into a kinder reflection…</p>
          )}

          {status === 'done' && reframedText && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-lg rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 p-6 sm:p-8 border border-rose-100 text-center"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 mb-4">
                <Heart className="h-5 w-5" />
              </div>
              <p className="text-lg text-slate-800 font-medium leading-relaxed">
                {reframedText}
              </p>
              <motion.button
                type="button"
                onClick={startListening}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 text-sm font-medium text-rose-600 hover:text-rose-700"
              >
                Say something else
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
