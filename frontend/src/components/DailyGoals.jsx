import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';

const initialGoals = [
    { id: 1, text: 'Take a mindful break', completed: false },
    { id: 2, text: 'Drink 2L of water', completed: false },
    { id: 3, text: 'Listen to calming music', completed: false },
];

const DailyGoals = () => {
    const [goals, setGoals] = useState(initialGoals);

    const toggleGoal = (id) => {
        setGoals(goals.map(goal =>
            goal.id === id ? { ...goal, completed: !goal.completed } : goal
        ));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 sm:mb-8 desktop:mb-0"
        >
            <h2 className="text-lg sm:text-xl desktop:text-[1.125rem] font-semibold mb-3 desktop:mb-4 text-gray-700">Daily Goals</h2>
            <div className="space-y-2">
                {goals.map((goal) => (
                    <motion.div
                        key={goal.id}
                        layout
                        initial={false}
                        onClick={() => toggleGoal(goal.id)}
                        className={`flex items-center gap-3 p-3.5 desktop:p-3 rounded-xl cursor-pointer transition-colors ${goal.completed ? 'bg-green-50' : 'bg-white shadow-sm hover:shadow-md'
                            }`}
                    >
                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            className={`shrink-0 ${goal.completed ? 'text-green-500' : 'text-gray-500'}`}
                        >
                            {goal.completed ? <CheckCircle2 size={22} className="desktop:w-5 desktop:h-5" /> : <Circle size={22} className="desktop:w-5 desktop:h-5" />}
                        </motion.div>
                        <span className={`flex-1 text-base desktop:text-[0.9375rem] min-w-0 ${goal.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                            {goal.text}
                        </span>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default DailyGoals;
