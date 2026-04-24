import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Splash from './pages/Splash';
import OnboardingDiscover from './pages/OnboardingDiscover';
import OnboardingTrack from './pages/OnboardingTrack';
import OnboardingRoadmap from './pages/OnboardingRoadmap';
import Authentication from './pages/Authentication';
import DomainSelection from './pages/DomainSelection';
import SpecializationSelection from './pages/SpecializationSelection';
import Dashboard from './pages/Dashboard';
import SkillAssessment from './pages/SkillAssessment';
import SkillGap from './pages/SkillGap';
import PersonalizedRoadmap from './pages/PersonalizedRoadmap';
import TopicDetail from './pages/TopicDetail';
import CvAnalysis from './pages/CvAnalysis';
import CvScore from './pages/CvScore';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding/discover" element={<OnboardingDiscover />} />
        <Route path="/onboarding/track" element={<OnboardingTrack />} />
        <Route path="/onboarding/roadmap" element={<OnboardingRoadmap />} />
        <Route path="/auth" element={<Authentication />} />
        <Route path="/domain" element={<DomainSelection />} />
        <Route path="/specialization" element={<SpecializationSelection />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assessment" element={<SkillAssessment />} />
        <Route path="/gap-analysis" element={<SkillGap />} />
        <Route path="/roadmap" element={<PersonalizedRoadmap />} />
        <Route path="/topic/:id" element={<TopicDetail />} />
        <Route path="/cv-analysis" element={<CvAnalysis />} />
        <Route path="/cv-score" element={<CvScore />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
