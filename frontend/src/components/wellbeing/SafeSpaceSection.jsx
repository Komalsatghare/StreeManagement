import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function SafeSpaceSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <div className="rounded-2xl bg-rose-50/80 border border-rose-200/60 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-rose-700 mb-3">
          <MessageCircle className="h-5 w-5" aria-hidden />
          <h2 className="text-lg font-semibold text-slate-800">Safe space · Speak your heart</h2>
        </div>
        <p className="text-slate-600 text-sm mb-4">
          Share a thought that's been hard on you. You'll receive a kind, gentle reflection—no judgment, ever.
        </p>
        <Link to="/speak">
          <motion.span
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-rose-400/90 text-white px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-rose-500/90 transition-colors"
          >
            Open safe space
            <MessageCircle className="h-4 w-4" />
          </motion.span>
        </Link>
      </div>
    </motion.section>
  );
}
