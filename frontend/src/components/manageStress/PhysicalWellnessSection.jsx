import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Flower2, Waves } from 'lucide-react';

const items = [
  {
    icon: Activity,
    title: 'Physical activities',
    description: 'Walking, running, or any movement helps release tension and boosts mood through endorphins.',
    color: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
    link: '/physical-activities',
  },
  {
    icon: Flower2,
    title: 'Yoga',
    description: 'Gentle stretches and mindful breathing improve flexibility and calm the nervous system.',
    color: 'from-green-50 to-emerald-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-700',
    link: '/yoga',
  },
  {
    icon: Waves,
    title: 'Progressive muscle relaxation',
    description: 'Tense and release muscle groups from head to toe to reduce physical stress and promote relaxation.',
    color: 'from-cyan-50 to-sky-50',
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-700',
    link: '/progressive-muscle-relaxation',
  },
];

export default function PhysicalWellnessSection() {
  return (
    <section className="mb-10" aria-labelledby="physical-wellness-heading">
      <h2 id="physical-wellness-heading" className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-6 rounded-full bg-emerald-500" aria-hidden />
        Physical wellness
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
