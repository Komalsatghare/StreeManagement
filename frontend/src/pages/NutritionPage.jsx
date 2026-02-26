import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Droplets, UtensilsCrossed, AlertTriangle, Trophy } from 'lucide-react';

const stressFoods = [
  { name: 'Leafy greens', emoji: '🥬', quote: 'Kale yeah! Your nerves will thank you.', benefit: 'Rich in folate and magnesium.' },
  { name: 'Complex carbs', emoji: '🍞', quote: 'Oats so simple, stress so gone.', benefit: 'Steady energy and serotonin support.' },
  { name: 'Bananas', emoji: '🍌', quote: 'Go bananas for calm. No monkey business.', benefit: 'Potassium and natural mood lift.' },
  { name: 'Fatty fish', emoji: '🐟', quote: 'Salmon say relax. Your brain agrees.', benefit: 'Omega-3s for brain health.' },
  { name: 'Nuts and seeds', emoji: '🥜', quote: 'Nut wrong with a handful of calm.', benefit: 'Magnesium and healthy fats.' },
  { name: 'Fruits', emoji: '🍓', quote: 'Berry nice way to chill out.', benefit: 'Vitamins and natural sweetness.' },
  { name: 'Milk & dairy', emoji: '🥛', quote: "Milk it for all the calm it's worth.", benefit: 'Calcium and tryptophan.' },
  { name: 'Dark chocolate', emoji: '🍫', quote: 'A square a day keeps the grump away.', benefit: 'Antioxidants and a little joy.' },
];

const warningFoods = [
  { name: 'Too much caffeine', reason: "Can increase anxiety and jitters. Stick to 1–2 cups if you're sensitive." },
  { name: 'Excess sugar', reason: 'Spikes and crashes can worsen mood and stress.' },
  { name: 'Highly processed foods', reason: 'Often low in nutrients and can affect how you feel.' },
  { name: 'Alcohol', reason: 'May feel relaxing short-term but disrupts sleep and can increase anxiety.' },
  { name: 'Heavy or fried meals', reason: 'Can make you sluggish and less able to cope with stress.' },
];

export default function NutritionPage() {
  const [glasses, setGlasses] = useState([false, false, false, false, false, false, false, false]);
  const [allDone, setAllDone] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);

  const completed = glasses.filter(Boolean).length;

  useEffect(() => {
    if (completed === 8 && !showReward) {
      setAllDone(true);
      setShowReward(true);
    }
  }, [completed, showReward]);

  const toggleGlass = (index) => {
    setGlasses((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const handleSetReminder = () => {
    setReminderSet(true);
    // In a real app you'd use notifications or a reminder API
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 via-slate-50 to-rose-50/30 text-slate-800 font-sans antialiased">
      <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <UtensilsCrossed className="h-4 w-4 text-amber-500" />
            Nutrition
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8 pb-16">
        {/* Hydration */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-sky-600 mb-3">
            <Droplets className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-slate-800">Keep yourself hydrated</h2>
          </div>
          <p className="text-slate-600 text-sm mb-4">Aim for 8 glasses of water today. Tap each glass when you've had one.</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {glasses.map((done, index) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => toggleGlass(index)}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-lg font-medium transition-all ${
                  done
                    ? 'bg-sky-400 border-sky-500 text-white line-through decoration-2'
                    : 'bg-sky-50 border-sky-200 text-sky-600 hover:border-sky-400'
                }`}
              >
                {index + 1}
              </motion.button>
            ))}
          </div>
          <p className="text-sm text-slate-500 mb-3">{completed} / 8 glasses</p>
          {!reminderSet ? (
            <button
              type="button"
              onClick={handleSetReminder}
              className="text-sm text-sky-600 hover:text-sky-700 font-medium"
            >
              Set a reminder to drink water
            </button>
          ) : (
            <p className="text-sm text-sky-600">Reminder set. We'll nudge you to sip!</p>
          )}
          {showReward && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 rounded-2xl bg-amber-100 border border-amber-300 p-4 flex items-center gap-3"
            >
              <Trophy className="h-8 w-8 text-amber-600 shrink-0" />
              <div>
                <p className="font-semibold text-amber-900">You did it!</p>
                <p className="text-sm text-amber-800">8 glasses down. Your body (and stress levels) thank you. 🎉</p>
              </div>
            </motion.div>
          )}
        </motion.section>

        {/* Stress-relief foods */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Foods that help relieve or manage stress</h2>
          <p className="text-slate-600 text-sm mb-4">Eat well, feel calmer. And yes, we had to add the puns.</p>
          <div className="space-y-3">
            {stressFoods.map((food, index) => (
              <motion.div
                key={food.name}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden>{food.emoji}</span>
                  <div>
                    <h3 className="font-medium text-slate-900">{food.name}</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{food.benefit}</p>
                    <p className="text-sm text-amber-700 font-medium mt-1 italic">"{food.quote}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Warning */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-rose-50 border border-rose-200 p-5"
        >
          <div className="flex items-center gap-2 text-rose-700 mb-3">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-slate-800">Warning</h2>
          </div>
          <p className="text-slate-600 text-sm mb-4">Foods to limit or avoid when stress is high — they can make it worse.</p>
          <ul className="space-y-3">
            {warningFoods.map((item) => (
              <li key={item.name} className="flex flex-col gap-0.5">
                <span className="font-medium text-slate-800 text-sm">{item.name}</span>
                <span className="text-slate-600 text-sm">{item.reason}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </main>
    </div>
  );
}
