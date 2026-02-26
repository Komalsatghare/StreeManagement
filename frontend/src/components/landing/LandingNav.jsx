import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Sparkles, Wind, Lightbulb, Heart, MessageCircle, Leaf, Layers } from 'lucide-react';
import { scrollTo } from '../../utils/scrollTo';

const navItems = [
  { type: 'scroll', id: 'hero', label: 'Home', icon: Home },
  { type: 'scroll', id: 'features', label: 'Features', icon: Sparkles },
  { type: 'route', path: '/breathe', label: 'Breathe', icon: Wind },
  { type: 'route', path: '/speak', label: 'Speak your heart', icon: MessageCircle },
  { type: 'route', path: '/manage-stress', label: 'Manage stress', icon: Layers },
  { type: 'scroll', id: 'tips', label: 'Tips', icon: Lightbulb },
];

export default function LandingNav({ onCtaClick }) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl shadow-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-slate-800 no-underline border-0 bg-transparent cursor-pointer"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
            <Leaf className="h-5 w-5 relative z-10" aria-hidden />
            <span className="absolute -inset-1 rounded-xl bg-emerald-400/20 animate-softPulse" />
          </span>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Stress Relief
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const key = item.type === 'route' ? item.path : item.id;
            if (item.type === 'route') {
              return (
                <Link
                  key={key}
                  to={item.path}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/80 transition-colors text-sm font-medium"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            }
            return (
              <button
                key={key}
                onClick={() => scrollTo(item.id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/80 transition-colors text-sm font-medium"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/wellbeing">
            <motion.span
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
            >
              <Heart className="h-4 w-4" />
              Start free
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
