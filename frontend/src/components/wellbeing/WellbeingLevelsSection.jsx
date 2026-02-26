import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sprout, Sun } from 'lucide-react';

const levels = [
  {
    level: 1,
    icon: Leaf,
    title: 'Level 1',
    subtitle: 'Extra gentleness',
    description: 'Your system might need more rest and softness right now. Small, kind steps are enough.',
    color: 'from-slate-50 to-slate-100',
    border: 'border-slate-200',
    iconBg: 'bg-slate-200/80',
    iconColor: 'text-slate-600',
  },
  {
    level: 2,
    icon: Sprout,
    title: 'Level 2',
    subtitle: 'Steady',
    description: 'You have some energy to work with. Gentle routines and small habits can feel supportive.',
    color: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
  },
  {
    level: 3,
    icon: Sun,
    title: 'Level 3',
    subtitle: 'More energy',
    description: 'You might feel ready for a bit more—still at your own pace. Growth and rest can go together.',
    color: 'from-amber-50 to-orange-50',
    border: 'border-amber-200',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
  },
];

export default function WellbeingLevelsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mb-10"
      aria-labelledby="wellbeing-levels-heading"
    >
      <h2 id="wellbeing-levels-heading" className="text-lg font-semibold text-slate-800 mb-4">
        Well-being is not a race. Where you are is okay.
      </h2>
      <p className="text-slate-600 text-sm mb-6">
        These levels are just a gentle way to choose what fits you today. Any level is valid.
      </p>
      <div className="space-y-4">
        {levels.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.level}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-2xl bg-gradient-to-br ${item.color} border ${item.border} p-4 sm:p-5`}
            >
              <div className="flex items-start gap-3">
                <div className={`shrink-0 rounded-xl p-2 ${item.iconBg} ${item.iconColor}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{item.title} · {item.subtitle}</h3>
                  <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
