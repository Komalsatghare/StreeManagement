import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Flower2 } from 'lucide-react';

const asanas = [
  {
    name: 'Child’s Pose (Balasana)',
    nameHindi: 'बालासन',
    description: 'Restful pose that calms the mind and gently stretches the back.',
    benefits: 'Relieves tension in back, hips, and shoulders. Good for anxiety.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
    icon: '🧘',
  },
  {
    name: 'Cat–Cow (Marjaryasana–Bitilasana)',
    nameHindi: 'मार्जरीआसन – बितिलासन',
    description: 'Gentle flow between rounding and arching the spine with the breath.',
    benefits: 'Releases spine and neck tension. Syncs movement with breath.',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=80',
    icon: '🐱',
  },
  {
    name: 'Legs Up the Wall (Viparita Karani)',
    nameHindi: 'विपरीत करणी',
    description: 'Lying on your back with legs resting vertically against a wall.',
    benefits: 'Calms the nervous system. Eases tired legs and mild swelling.',
    image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400&q=80',
    icon: '🦵',
  },
  {
    name: 'Corpse Pose (Savasana)',
    nameHindi: 'शवासन',
    description: 'Lying flat on your back, arms and legs relaxed, eyes closed.',
    benefits: 'Deep rest and integration. Lowers heart rate and stress.',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&q=80',
    icon: '😌',
  },
  {
    name: 'Seated Forward Bend (Paschimottanasana)',
    nameHindi: 'पश्चिमोत्तानासन',
    description: 'Sitting with legs extended, folding forward from the hips.',
    benefits: 'Stretches back and hamstrings. Quietens the mind.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80',
    icon: '🙏',
  },
];

export default function YogaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-emerald-50/40 text-slate-800 font-sans antialiased">
      <header className="border-b border-slate-200/50 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/manage-stress" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <Flower2 className="h-4 w-4 text-green-500" />
            Yoga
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
            Gentle yoga for stress relief
          </h1>
          <p className="mt-1 text-slate-600 text-sm">
            Simple asanas to stretch, breathe, and calm the nervous system.
          </p>
        </motion.div>

        <div className="space-y-6">
          {asanas.map((pose, index) => (
            <motion.article
              key={pose.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden"
            >
              <div className="aspect-video bg-slate-100 relative">
                <img
                  src={pose.image}
                  alt={pose.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 text-2xl bg-white/90 rounded-lg px-2 py-1 shadow-sm" aria-hidden>
                  {pose.icon}
                </span>
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-slate-900">{pose.name}</h2>
                {pose.nameHindi && (
                  <p className="text-xs text-slate-500 mt-0.5">{pose.nameHindi}</p>
                )}
                <p className="text-sm text-slate-600 mt-2">{pose.description}</p>
                <p className="text-sm text-green-700 mt-2 font-medium">{pose.benefits}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </main>
    </div>
  );
}
