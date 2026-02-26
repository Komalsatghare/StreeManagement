import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const weekThemes = [
  { week: 1, focus: 'Rest & gentleness', tip: 'One small pause each day—even 2 minutes of quiet.' },
  { week: 2, focus: 'Breath & body', tip: 'One gentle breath exercise or stretch when you remember.' },
  { week: 3, focus: 'Kind self-talk', tip: 'Notice one harsh thought and soften it with one kind sentence.' },
  { week: 4, focus: 'Small connection', tip: 'One tiny act of care for yourself or someone else.' },
];

export default function CalmingPlanSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mb-10"
      aria-labelledby="calming-plan-heading"
    >
      <div className="flex items-center gap-2 text-violet-600 mb-4">
        <Calendar className="h-5 w-5" aria-hidden />
        <h2 id="calming-plan-heading" className="text-lg font-semibold text-slate-800">
          A 30-day calming plan
        </h2>
      </div>
      <p className="text-slate-600 text-sm mb-6">
        One gentle focus per week. Skip days if you need to—this is guidance, not a test.
      </p>
      <div className="space-y-3">
        {weekThemes.map((item, index) => (
          <motion.div
            key={item.week}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="rounded-xl bg-violet-50/80 border border-violet-200/60 p-4"
          >
            <p className="font-medium text-slate-800 text-sm">Week {item.week} · {item.focus}</p>
            <p className="text-slate-600 text-sm mt-1">{item.tip}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
