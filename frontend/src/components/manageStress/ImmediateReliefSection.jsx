import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Music, Moon } from 'lucide-react';

const items = [
  {
    icon: Music,
    title: 'Listen to music',
    description: 'Calming or uplifting music can quickly shift your mood and lower stress hormones.',
    color: 'from-violet-50 to-purple-50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-700',
    link: '/calming-music',
  },
  {
    icon: Moon,
    title: 'Get quality sleep',
    description: 'Rest helps your mind and body recover. Aim for consistent sleep times and a dark, quiet room.',
    color: 'from-indigo-50 to-blue-50',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-700',
    link: null,
  },
];

export default function ImmediateReliefSection() {
  return (
    <section className="mb-10" aria-labelledby="immediate-relief-heading">
      <h2 id="immediate-relief-heading" className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 rounded-full bg-violet-500" aria-hidden />
        Immediate relief
      </h2>
      <div className="space-y-4">
        {items.map((item, index) => {
          const Icon = item.icon;
          const content = (
            <>
              <div className={`shrink-0 rounded-lg p-2 ${item.iconBg} ${item.iconColor}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-0.5">{item.description}</p>
              </div>
            </>
          );
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl bg-gradient-to-br ${item.color} p-4 border border-white/80 shadow-sm ${item.link ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
            >
              {item.link ? (
                <Link to={item.link} className="flex items-start gap-3 no-underline text-inherit">
                  {content}
                </Link>
              ) : (
                <div className="flex items-start gap-3">{content}</div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
