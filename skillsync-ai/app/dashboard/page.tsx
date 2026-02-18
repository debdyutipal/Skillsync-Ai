'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, RoadmapStep } from '@/lib/types';
import { getFromLocalStorage, saveToLocalStorage, STORAGE_KEYS, getGreeting, getRandomQuote } from '@/lib/utils';
import { motivationalQuotes, generateRoadmap, mentors, quizQuestions } from '@/lib/mockData';
import OnboardingModal from '@/components/modals/OnboardingModal';
import QuizModal from '@/components/modals/QuizModal';
import Navbar from '@/components/dashboard/Navbar';
import DashboardTab from '@/components/dashboard/DashboardTab';
import AnalyticsTab from '@/components/dashboard/AnalyticsTab';
import RoadmapTab from '@/components/dashboard/RoadmapTab';
import MentorsTab from '@/components/dashboard/MentorsTab';
import ResourcesTab from '@/components/dashboard/ResourcesTab';
import ProfileTab from '@/components/dashboard/ProfileTab';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');

  useEffect(() => {
    const savedUser = getFromLocalStorage(STORAGE_KEYS.USER);
    const savedRoadmap = getFromLocalStorage(STORAGE_KEYS.ROADMAP);
    const savedTheme = getFromLocalStorage(STORAGE_KEYS.THEME);

    if (!savedUser) {
      router.push('/auth/login');
      return;
    }

    setUser(savedUser);
    if (savedRoadmap) setRoadmap(savedRoadmap);
    if (savedTheme === 'dark') setDarkMode(true);
    setCurrentQuote(getRandomQuote(motivationalQuotes));

    if (!savedUser.onboardingCompleted) {
      setShowOnboarding(true);
    }
  }, [router]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      saveToLocalStorage(STORAGE_KEYS.THEME, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      saveToLocalStorage(STORAGE_KEYS.THEME, 'light');
    }
  }, [darkMode]);

  const handleOnboardingComplete = (updatedUser: User) => {
    setUser(updatedUser);
    saveToLocalStorage(STORAGE_KEYS.USER, updatedUser);
    setShowOnboarding(false);
    setShowQuizModal(true);

    const newRoadmap = generateRoadmap(updatedUser.areasOfInterest, updatedUser.level);
    setRoadmap(newRoadmap);
    saveToLocalStorage(STORAGE_KEYS.ROADMAP, newRoadmap);
  };

  const handleQuizComplete = (level: 'Beginner' | 'Intermediate' | 'Advanced') => {
    if (user) {
      const updatedUser = { ...user, level, quizCompleted: true };
      setUser(updatedUser);
      saveToLocalStorage(STORAGE_KEYS.USER, updatedUser);
    }
    setShowQuizModal(false);
  };

  const handleSkipQuiz = () => {
    setShowQuizModal(false);
  };

  const toggleRoadmapStep = (id: string) => {
    const updatedRoadmap = roadmap.map((step) =>
      step.id === id ? { ...step, completed: !step.completed } : step
    );
    setRoadmap(updatedRoadmap);
    saveToLocalStorage(STORAGE_KEYS.ROADMAP, updatedRoadmap);
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/auth/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (showOnboarding) {
    return <OnboardingModal user={user} onComplete={handleOnboardingComplete} />;
  }

  if (showQuizModal) {
    return <QuizModal onComplete={handleQuizComplete} onSkip={handleSkipQuiz} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardTab user={user} roadmap={roadmap} quote={currentQuote} />
        )}
        {activeTab === 'analytics' && <AnalyticsTab user={user} />}
        {activeTab === 'roadmap' && (
          <RoadmapTab roadmap={roadmap} onToggle={toggleRoadmapStep} />
        )}
        {activeTab === 'mentors' && <MentorsTab mentors={mentors} />}
        {activeTab === 'resources' && <ResourcesTab />}
        {activeTab === 'profile' && <ProfileTab user={user} />}
      </div>
    </div>
  );
}
