import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart } from 'lucide-react';

const items = [
  {
    icon: BookOpen,
    title: 'Journaling',
    description: 'Write down your thoughts and feelings. It can help you process emotions and gain clarity.',
    color: 'from-amber-50 to-orange-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
  },
  {
    icon: Heart,
    title: 'Practice gratitude',
    description: "Notice and note a few things you're grateful for each day. It shifts focus toward the positive.",
    color: 'from-rose-50 to-pink-50',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-700',
  },
];

export default function SelfReflectionSection() {
  return (
    <section className="mb-10" aria-labelledby="self-reflection-heading">
      <h2 id="self-reflection-heading" className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 rounded-full bg-amber-500" aria-hidden />
        Self reflection
      </h2>
      <div className="space-y-4">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl bg-gradient-to-br ${item.color} p-4 border border-white/80 shadow-sm`}
            >
              <div className="flex items-start gap-3">
                <div className={`shrink-0 rounded-lg p-2 ${item.iconBg} ${item.iconColor}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{item.description}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
