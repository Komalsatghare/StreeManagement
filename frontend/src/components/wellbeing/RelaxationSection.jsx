import React from 'react';
import { motion } from 'framer-motion';
import { Music, Moon, StretchHorizontal } from 'lucide-react';

const ideas = [
  { icon: Music, text: 'Listen to something calm—music, nature sounds, or silence.', color: 'text-violet-600' },
  { icon: Moon, text: 'Rest when you can. Sleep is a way your body heals.', color: 'text-indigo-600' },
  { icon: StretchHorizontal, text: 'One gentle stretch or a short walk—only if it feels right.', color: 'text-teal-600' },
];

export default function RelaxationSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mb-10"
      aria-labelledby="relaxation-heading"
    >
      <h2 id="relaxation-heading" className="text-lg font-semibold text-slate-800 mb-4">
        Simple relaxation ideas
      </h2>
      <p className="text-slate-600 text-sm mb-4">
        Pick one if it feels good. Or simply close your eyes for a moment.
      </p>
      <ul className="space-y-3">
        {ideas.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.li
              key={item.text}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="flex items-start gap-3 rounded-xl bg-white/70 border border-slate-200/80 p-3"
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${item.color}`} aria-hidden />
              <span className="text-slate-600 text-sm">{item.text}</span>
            </motion.li>
          );
        })}
      </ul>
    </motion.section>
  );
}
