import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Activity, Footprints, StretchHorizontal, Heart } from 'lucide-react';

const exercises = [
  {
    icon: Footprints,
    title: 'Walking',
    description: 'Even 10–15 minutes of walking can lower cortisol and boost mood.',
    tips: 'Walk at a comfortable pace. Notice your breath and surroundings.',
    color: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
  },
  {
    icon: StretchHorizontal,
    title: 'Stretching',
    description: 'Gentle stretches release muscle tension and calm the nervous system.',
    tips: 'Hold each stretch 15–30 seconds. Breathe slowly. Never push into pain.',
    color: 'from-green-50 to-emerald-50',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-700',
  },
  {
    icon: Activity,
    title: 'Light cardio',
    description: 'Brisk walk, light jog, or cycling helps release endorphins and reduce stress.',
    tips: 'Start slow. 20–30 minutes a few times a week is enough to feel the benefits.',
    color: 'from-teal-50 to-cyan-50',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-700',
  },
  {
    icon: Heart,
    title: 'Dance or move freely',
    description: 'Moving to music you enjoy can lift mood and release stored tension.',
    tips: 'No rules—just move in a way that feels good for 5–10 minutes.',
    color: 'from-rose-50 to-pink-50',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-700',
  },
];

export default function PhysicalActivitiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 to-teal-50/40 text-slate-800 font-sans antialiased">
      <header className="border-b border-slate-200/50 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/manage-stress" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <Activity className="h-4 w-4 text-emerald-500" />
            Physical activities
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-xl font-semibold text-slate-800 sm:text-2xl">
            Movement that helps with stress
          </h1>
          <p className="mt-1 text-slate-600 text-sm">
            Gentle, regular activity can ease tension and improve mood. Pick what fits you.
          </p>
        </motion.div>

        <div className="space-y-5">
          {exercises.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className={`rounded-2xl bg-gradient-to-br ${item.color} border border-white/80 p-5 shadow-sm`}
              >
                <div className="flex items-start gap-3">
                  <div className={`shrink-0 rounded-xl p-2.5 ${item.iconBg} ${item.iconColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900">{item.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{item.description}</p>
                    <p className="text-sm text-slate-500 mt-2 italic">{item.tips}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
