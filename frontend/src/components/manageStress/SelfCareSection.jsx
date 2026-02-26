import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const items = [
  {
    icon: Shield,
    title: 'Set boundaries',
    description: 'Say no when you need to. Protecting your time and energy is a form of self-care.',
    color: 'from-slate-50 to-slate-100',
    iconBg: 'bg-slate-200',
    iconColor: 'text-slate-700',
  },
];

export default function SelfCareSection() {
  return (
    <section className="mb-10" aria-labelledby="self-care-heading">
      <h2 id="self-care-heading" className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 rounded-full bg-slate-500" aria-hidden />
        Self care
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
