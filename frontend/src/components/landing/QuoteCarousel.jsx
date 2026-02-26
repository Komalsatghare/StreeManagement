import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { quotes } from '../../data/landingData';

export default function QuoteCarousel() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative z-10 py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          key={quoteIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-8 sm:p-10 border border-amber-100 text-center relative"
        >
          <Quote className="absolute top-4 left-4 h-10 w-10 text-amber-200" aria-hidden />
          <p className="text-lg sm:text-xl text-slate-700 font-medium italic relative z-10">
            "{quotes[quoteIndex]}"
          </p>
          <div className="mt-4 flex justify-center gap-1">
            {quotes.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setQuoteIndex(i)}
                className={`h-2 rounded-full transition-all ${i === quoteIndex ? 'w-6 bg-amber-400' : 'w-2 bg-amber-200'}`}
                aria-label={`Quote ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
