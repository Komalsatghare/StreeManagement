import React from 'react';
import { motion } from 'framer-motion';
import { calmVisuals } from '../../data/landingData';

export default function CalmVisualsSection() {
  return (
    <section className="relative z-10 py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-bold text-slate-900 sm:text-3xl"
        >
          A moment of calm
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-2 max-w-md text-center text-slate-600"
        >
          Nature and rest help your nervous system reset.
        </motion.p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {calmVisuals.map((item) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex flex-col items-center gap-2"
              >
                <div className={`rounded-2xl bg-white p-4 shadow-md border border-slate-100 ${item.color}`}>
                  <Icon className="h-10 w-10 sm:h-12 sm:w-12" />
                </div>
                <span className="text-sm font-medium text-slate-600">{item.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
