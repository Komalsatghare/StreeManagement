import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Waves, Hand, Smile } from 'lucide-react';

const steps = [
  { area: 'Feet & lower legs', action: 'Tense your feet and calves for 5 seconds, then release. Notice the warmth and heaviness.', icon: null },
  { area: 'Thighs', action: 'Tighten your thighs for 5 seconds, then let go completely.', icon: null },
  { area: 'Belly & lower back', action: 'Gently tense your stomach and lower back, then release.', icon: null },
  { area: 'Chest & shoulders', action: 'Squeeze your chest and pull shoulders back slightly, then relax.', icon: null },
  { area: 'Arms', action: 'Clench your fists and tense your arms for 5 seconds, then release.', icon: Hand },
  { area: 'Face & jaw', action: 'Clench your jaw and squeeze your face muscles, then let everything go soft.', icon: Smile },
];

export default function ProgressiveMuscleRelaxationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50/40 to-sky-50/40 text-slate-800 font-sans antialiased">
      <header className="border-b border-slate-200/50 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/manage-stress" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <Waves className="h-4 w-4 text-cyan-500" />
            Progressive muscle relaxation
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
            Tense and release
          </h1>
          <p className="mt-1 text-slate-600 text-sm">
            Work through each muscle group: tense for a few seconds, then let go. Helps reduce physical stress.
          </p>
        </motion.div>

        <div className="rounded-2xl bg-white/80 border border-sky-200/60 p-4 mb-6">
          <p className="text-sm text-slate-600">
            <strong>Tip:</strong> Do this seated or lying down. Breathe slowly. Only tense to about 70%—never strain.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.area}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-xl bg-gradient-to-br from-cyan-50 to-sky-50 border border-sky-200/60 p-4 flex items-start gap-3"
              >
                {Icon && (
                  <div className="shrink-0 rounded-lg bg-sky-100 p-2 text-sky-700">
                    <Icon className="h-5 w-5" />
                  </div>
                )}
                {!Icon && (
                  <div className="shrink-0 rounded-lg bg-sky-100 p-2 text-sky-600 text-lg font-bold w-9 h-9 flex items-center justify-center">
                    {index + 1}
                  </div>
                )}
                <div>
                  <h2 className="font-semibold text-slate-800">{step.area}</h2>
                  <p className="text-sm text-slate-600 mt-0.5">{step.action}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
