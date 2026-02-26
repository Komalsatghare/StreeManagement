import React from 'react';
import Header from '../components/Header';
import MoodTracker from '../components/MoodTracker';
import BreathingExercise from '../components/BreathingExercise';
import DailyGoals from '../components/DailyGoals';
import QuoteCard from '../components/QuoteCard';

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans px-4 py-6 sm:p-6 lg:p-8 desktop:p-10 desktop:max-w-[1400px] desktop:mx-auto transition-colors duration-500">
      <div className="w-full max-w-md mx-auto desktop:max-w-none">
        <Header />
        <div className="desktop:grid desktop:grid-cols-2 desktop:gap-x-8 desktop:gap-y-8 desktop:mt-8">
          <MoodTracker />
          <BreathingExercise />
          <DailyGoals />
          <QuoteCard />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
