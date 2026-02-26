import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function BreatheExerciseCircle() {
  const [breathPhase, setBreathPhase] = useState('idle'); // idle | inhale | exhale

  const runOneBreath = () => {
    if (breathPhase !== 'idle') return;
    setBreathPhase('inhale');
    setTimeout(() => setBreathPhase('exhale'), 3000);
    setTimeout(() => setBreathPhase('idle'), 6000);
  };

  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={runOneBreath}
        className="focus:outline-none focus:ring-4 focus:ring-emerald-300 rounded-full"
        aria-label="Run one breathing cycle"
      >
        <motion.div
          className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-xl shadow-emerald-500/30 flex items-center justify-center cursor-pointer"
          animate={
            breathPhase === 'inhale'
              ? { scale: [1, 1.2], transition: { duration: 3, ease: 'easeInOut' } }
              : breathPhase === 'exhale'
                ? { scale: [1.2, 1], transition: { duration: 3, ease: 'easeInOut' } }
                : { scale: 1 }
          }
        >
          <span className="text-white font-semibold text-lg">
            {breathPhase === 'idle' && 'Breathe with me'}
            {breathPhase === 'inhale' && 'Breathe in…'}
            {breathPhase === 'exhale' && 'Breathe out…'}
          </span>
        </motion.div>
      </button>
    </div>
  );
}
