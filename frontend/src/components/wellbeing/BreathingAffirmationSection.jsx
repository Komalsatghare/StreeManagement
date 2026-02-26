import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wind, Quote } from 'lucide-react';

const affirmations = [
  'You are allowed to rest.',
  'Small steps still count.',
  'You don\'t have to be okay right now.',
];

export default function BreathingAffirmationSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mb-10 space-y-8"
    >
      <div className="rounded-2xl bg-sky-50/80 border border-sky-200/60 p-6">
        <div className="flex items-center gap-2 text-sky-700 mb-3">
          <Wind className="h-5 w-5" aria-hidden />
          <h2 className="text-lg font-semibold text-slate-800">Breathe with me</h2>
        </div>
        <p className="text-slate-600 text-sm mb-4">
          One minute of guided breathing can slow your nervous system. No pressure—when you're ready.
        </p>
        <Link to="/breathe">
          <motion.span
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-sky-400/90 text-white px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-sky-500/90 transition-colors"
          >
            Start breathing
            <Wind className="h-4 w-4" />
          </motion.span>
        </Link>
      </div>

      <div className="rounded-2xl bg-amber-50/80 border border-amber-200/60 p-6">
        <div className="flex items-center gap-2 text-amber-700 mb-3">
          <Quote className="h-5 w-5" aria-hidden />
          <h2 className="text-lg font-semibold text-slate-800">A gentle reminder</h2>
        </div>
        <p className="text-slate-700 font-medium italic">
          "{affirmations[Math.floor(Math.random() * affirmations.length)]}"
        </p>
      </div>
    </motion.section>
  );
}
