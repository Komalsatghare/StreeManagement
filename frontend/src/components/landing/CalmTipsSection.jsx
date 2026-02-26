import React from 'react';
import { motion } from 'framer-motion';
import { calmTips } from '../../data/landingData';

export default function CalmTipsSection() {
  return (
    <section id="tips" className="relative z-10 py-16 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl font-bold text-slate-900 sm:text-3xl"
        >
          Small steps, big calm
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-2 max-w-xl text-center text-slate-600"
        >
          Easy habits that help your mind and body feel better.
        </motion.p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {calmTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <motion.div
                key={tip.text}
                initial={{ opacity: 0, x: index % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className={`flex items-start gap-3 rounded-xl ${tip.bg} p-4 border border-white/80`}
              >
                <div className={`shrink-0 rounded-lg bg-white/80 p-2 ${tip.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-slate-700 text-sm leading-relaxed pt-0.5">{tip.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
