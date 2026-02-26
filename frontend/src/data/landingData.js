import {
  Smile,
  Wind,
  Target,
  Droplets,
  Moon,
  Footprints,
  Smartphone,
  Sun,
  Leaf,
  Flower2,
} from 'lucide-react';

export const features = [
  {
    icon: Smile,
    title: 'Mood Tracking',
    description: 'Check in with how you feel. Notice patterns and be kinder to yourself.',
    color: 'from-amber-50 to-orange-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
    hoverBorder: 'hover:border-amber-200',
  },
  {
    icon: Wind,
    title: 'Breathing Exercises',
    description: 'Guided breathing to slow your mind. A few minutes can bring you back to now.',
    color: 'from-indigo-50 to-blue-50',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-700',
    hoverBorder: 'hover:border-indigo-200',
  },
  {
    icon: Target,
    title: 'Daily Goals',
    description: 'Small wellbeing goals—hydration, rest, movement—that add up over time.',
    color: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-200',
  },
];

export const calmTips = [
  { icon: Droplets, text: 'Stay hydrated — water helps your body handle stress.', color: 'text-sky-600', bg: 'bg-sky-50' },
  { icon: Moon, text: 'Sleep well — rest is when your mind repairs itself.', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Footprints, text: 'Short walks — even 5 minutes can shift your mood.', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: Smartphone, text: 'Unplug sometimes — screens can wait.', color: 'text-rose-600', bg: 'bg-rose-50' },
];

export const quotes = [
  'Breathing in, I calm my body. Breathing out, I smile.',
  "You don't have to control your thoughts. Just stop letting them control you.",
  'The greatest weapon against stress is choosing one thought over another.',
  'Peace begins with a single breath.',
];

export const calmVisuals = [
  { Icon: Sun, label: 'Sunlight', color: 'text-amber-500', delay: 0 },
  { Icon: Leaf, label: 'Green spaces', color: 'text-emerald-500', delay: 0.1 },
  { Icon: Flower2, label: 'Quiet moments', color: 'text-rose-400', delay: 0.2 },
  { Icon: Wind, label: 'Fresh air', color: 'text-sky-500', delay: 0.3 },
];
