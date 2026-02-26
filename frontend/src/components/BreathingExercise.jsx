import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wind, Play, Pause } from 'lucide-react';

const BreathingExercise = () => {
    const [isActive, setIsActive] = useState(false);
    const [text, setText] = useState('Ready?');

    useEffect(() => {
        let interval;
        if (isActive) {
            let phase = 'Inhale';
            setText(phase);
            interval = setInterval(() => {
                phase = phase === 'Inhale' ? 'Exhale' : 'Inhale';
                setText(phase);
            }, 4000); // 4 seconds inhale, 4 seconds exhale
        } else {
            setText('Ready?');
        }
        return () => clearInterval(interval);
    }, [isActive]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 sm:p-6 desktop:p-5 rounded-2xl mb-6 sm:mb-8 desktop:mb-0 relative overflow-hidden"
        >
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 desktop:gap-5">
                <div className="flex-1 min-w-0">
                    <h2 className="text-xl sm:text-2xl desktop:text-[1.25rem] font-bold text-indigo-900 mb-1.5 desktop:mb-2">Breathing Exercise</h2>
                    <p className="text-indigo-600 text-sm desktop:text-[0.875rem] mb-4">Take a moment to center yourself. Follow the circle to breathe in time.</p>
                    <button
                        onClick={() => setIsActive(!isActive)}
                        className="flex items-center gap-2 px-5 py-2.5 desktop:px-4 desktop:py-2 bg-indigo-600 text-white rounded-full text-sm desktop:text-[0.875rem] font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        {isActive ? <><Pause size={18} className="desktop:w-4 desktop:h-4" /> Pause</> : <><Play size={18} className="desktop:w-4 desktop:h-4" /> Start</>}
                    </button>
                </div>

                <div className="relative flex items-center justify-center w-40 h-40 sm:w-48 sm:h-48 desktop:w-36 desktop:h-36 shrink-0">
                    {/* Background circles */}
                    <motion.div
                        animate={isActive ? { scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] } : { scale: 1, opacity: 0.1 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute w-full h-full rounded-full bg-indigo-400"
                    />

                    {/* Main breathing circle */}
                    <motion.div
                        animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="w-28 h-28 sm:w-32 sm:h-32 desktop:w-24 desktop:h-24 bg-white rounded-full shadow-lg flex items-center justify-center relative z-10"
                    >
                        <span className="text-indigo-600 font-bold text-base sm:text-lg desktop:text-sm">{text}</span>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default BreathingExercise;
