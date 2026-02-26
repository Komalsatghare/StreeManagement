import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const quotes = [
    "Breathing in, I calm my body. Breathing out, I smile.",
    "Stress is caused by being 'here' but wanting to be 'there'.",
    "You don’t have to control your thoughts. You just have to stop letting them control you.",
    "The greatest weapon against stress is our ability to choose one thought over another."
];

const QuoteCard = () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-orange-50 p-5 sm:p-6 desktop:p-4 rounded-2xl relative overflow-hidden"
        >
            <Quote className="absolute top-3 left-3 text-orange-200 w-10 h-10 desktop:w-9 desktop:h-9 -z-0" />
            <div className="relative z-10 text-center max-w-xl mx-auto">
                <p className="text-base sm:text-lg desktop:text-[0.9375rem] text-gray-700 font-medium italic mb-2 leading-snug">"{randomQuote}"</p>
                <div className="w-10 desktop:w-8 h-0.5 bg-orange-200 mx-auto rounded-full" />
            </div>
        </motion.div>
    );
};

export default QuoteCard;
