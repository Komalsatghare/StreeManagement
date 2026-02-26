import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Wind } from 'lucide-react';
import BreatheExerciseCircle from '../components/landing/BreatheExerciseCircle';

const MotionDiv = motion.div;

export default function BreathePage() {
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
        <MotionDiv
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mb-6">
            <Wind className="h-7 w-7" aria-hidden />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Pause for one breath
          </h1>
          <p className="mt-2 text-slate-600 max-w-md mx-auto">
            Click the circle and follow it—breathe in as it grows, out as it shrinks.
          </p>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-12"
        >
          <BreatheExerciseCircle />
        </MotionDiv>
      </main>
    </div>
  );
}
