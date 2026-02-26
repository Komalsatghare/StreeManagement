import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const labels = {
  1: 'Really heavy',
  2: 'Tired',
  3: 'Okay',
  4: 'Calm',
  5: 'Light',
};

export default function MoodCheckSection() {
  const [value, setValue] = useState(3);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-8"
    >
      <div className="flex items-center gap-2 text-rose-600 mb-4">
        <Heart className="h-5 w-5" aria-hidden />
        <h2 className="text-lg font-semibold text-slate-800">How are you feeling right now?</h2>
      </div>
      <p className="text-slate-600 text-sm mb-4">
        Move the slider to where you are. It's okay to be anywhere.
      </p>
      <input
        type="range"
        min="1"
        max="5"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none bg-slate-200 accent-rose-400 cursor-pointer"
        aria-label="How you feel from heavy to light"
      />
      <p className="mt-2 text-sm font-medium text-slate-700">
        {labels[value]}
      </p>
    </motion.section>
  );
}
