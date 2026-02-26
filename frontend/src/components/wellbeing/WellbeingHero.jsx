import React from 'react';
import { motion } from 'framer-motion';
import { Sun } from 'lucide-react';

export default function WellbeingHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center py-12 sm:py-16"
    >
      <motion.div
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100/80 text-amber-600 mb-6"
      >
        <Sun className="h-7 w-7" aria-hidden />
      </motion.div>
      <h1 className="text-2xl font-semibold text-slate-800 sm:text-3xl max-w-md mx-auto leading-relaxed">
        You're safe here. We're glad you came.
      </h1>
      <p className="mt-3 text-slate-600 text-lg max-w-sm mx-auto">
        No pressure, no judgment. Just a gentle space for you.
      </p>
    </motion.section>
  );
}
