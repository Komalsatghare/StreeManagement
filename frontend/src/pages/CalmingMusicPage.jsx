import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Music, CloudRain, Piano, Trees, Waves } from 'lucide-react';

const options = [
  {
    id: 'rain',
    title: 'Rain sounds',
    description: 'Soft rain to drift and relax',
    icon: CloudRain,
    color: 'from-slate-100 to-sky-100',
    iconBg: 'bg-sky-200/80',
    iconColor: 'text-sky-700',
    videoId: 'WO5VdAP3G98',
  },
  {
    id: 'piano',
    title: 'Piano',
    description: 'Gentle piano for calm focus',
    icon: Piano,
    color: 'from-amber-50 to-orange-50',
    iconBg: 'bg-amber-200/80',
    iconColor: 'text-amber-800',
    videoId: '9ZEURctrhhw',
  },
  {
    id: 'nature',
    title: 'Nature',
    description: 'Forest and birds, slow down',
    icon: Trees,
    color: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-200/80',
    iconColor: 'text-emerald-800',
    videoId: 'buqt6_CjtuI',
  },
  {
    id: 'ocean',
    title: 'Ocean waves',
    description: 'Waves and sea for peace',
    icon: Waves,
    color: 'from-cyan-50 to-blue-50',
    iconBg: 'bg-cyan-200/80',
    iconColor: 'text-cyan-800',
    videoId: 'n4Bq2s9eqgo',
  },
];

export default function CalmingMusicPage() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/40 via-slate-50/50 to-sky-50/40 text-slate-800 font-sans antialiased overflow-hidden">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-violet-300 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-sky-300 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.22, 0.12],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-amber-200 blur-3xl"
        />
      </div>

      <header className="relative z-10 border-b border-slate-200/50 bg-white/70 backdrop-blur-md">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link
            to="/manage-stress"
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <Music className="h-4 w-4 text-violet-500" />
            Calming music
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-2xl px-4 py-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-xl font-semibold text-slate-800 sm:text-2xl">
            Choose what soothes you
          </h1>
          <p className="mt-1 text-slate-600 text-sm">
            Tap a card to listen. Take your time.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {options.map((option, index) => {
            const Icon = option.icon;
            const isActive = selected?.id === option.id;
            return (
              <motion.button
                key={option.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(selected?.id === option.id ? null : option)}
                className={`rounded-2xl bg-gradient-to-br ${option.color} border-2 p-4 text-left shadow-sm transition-colors ${
                  isActive ? 'border-violet-400 ring-2 ring-violet-200' : 'border-white/80 hover:border-violet-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={isActive ? { rotate: [0, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                    className={`rounded-xl p-2.5 ${option.iconBg} ${option.iconColor}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <div>
                    <h2 className="font-semibold text-slate-800">{option.title}</h2>
                    <p className="text-sm text-slate-600">{option.description}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-8 overflow-hidden"
            >
              <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-lg overflow-hidden">
                <p className="text-sm text-slate-600 px-4 pt-4 pb-2">
                  Now playing: <span className="font-medium text-slate-800">{selected.title}</span>
                </p>
                <div className="aspect-video w-full bg-slate-200">
                  <iframe
                    title={`Calming ${selected.title}`}
                    src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
