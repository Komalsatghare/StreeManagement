import React, { useState } from 'react';
import { motion } from 'framer-motion';

const moods = [
    { label: 'Calm', emoji: '😌', color: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' },
    { label: 'Anxious', emoji: '😖', color: 'bg-orange-100 text-orange-800 hover:bg-orange-200' },
    { label: 'Stressed', emoji: '😫', color: 'bg-red-100 text-red-800 hover:bg-red-200' },
    { label: 'Happy', emoji: '😄', color: 'bg-blue-100 text-blue-800 hover:bg-blue-200' },
];

const MoodTracker = () => {
    const [selectedMood, setSelectedMood] = useState(null);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 sm:mb-8 desktop:mb-0"
        >
            <h2 className="text-lg sm:text-xl desktop:text-[1.125rem] font-semibold mb-3 desktop:mb-4 text-gray-700">How are you feeling today?</h2>
            <div className="flex flex-wrap gap-2 sm:gap-3 desktop:gap-2.5">
                {moods.map((mood) => (
                    <motion.button
                        key={mood.label}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedMood(mood.label)}
                        className={`flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5 desktop:px-4 desktop:py-2 rounded-lg desktop:rounded-xl text-sm desktop:text-[0.9375rem] font-medium transition-colors ${mood.color
                            } ${selectedMood === mood.label ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                    >
                        <span className="text-base desktop:text-lg">{mood.emoji}</span>
                        {mood.label}
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};

export default MoodTracker;
