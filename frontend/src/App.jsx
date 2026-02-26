import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import WellBeingPage from './pages/WellBeingPage';
import Dashboard from './pages/Dashboard';
import SpeakYourHeartPage from './pages/SpeakYourHeartPage';
import BreathePage from './pages/BreathePage';
import ManageStressPage from './pages/ManageStressPage';
import CalmingMusicPage from './pages/CalmingMusicPage';
import PhysicalActivitiesPage from './pages/PhysicalActivitiesPage';
import YogaPage from './pages/YogaPage';
import ProgressiveMuscleRelaxationPage from './pages/ProgressiveMuscleRelaxationPage';
import ConsultantPage from './pages/ConsultantPage';
import NutritionPage from './pages/NutritionPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/consultant" element={<ConsultantPage />} />
      <Route path="/nutrition" element={<NutritionPage />} />
      <Route path="/wellbeing" element={<WellBeingPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/speak" element={<SpeakYourHeartPage />} />
      <Route path="/breathe" element={<BreathePage />} />
      <Route path="/manage-stress" element={<ManageStressPage />} />
      <Route path="/calming-music" element={<CalmingMusicPage />} />
      <Route path="/physical-activities" element={<PhysicalActivitiesPage />} />
      <Route path="/yoga" element={<YogaPage />} />
      <Route path="/progressive-muscle-relaxation" element={<ProgressiveMuscleRelaxationPage />} />
    </Routes>
  );
}

export default App;
