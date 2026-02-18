import { User, RoadmapStep } from './types';

export const STORAGE_KEYS = {
  USER: 'skillsync_user',
  ROADMAP: 'skillsync_roadmap',
  THEME: 'skillsync_theme',
};

export const saveToLocalStorage = (key: string, data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
};

export const getFromLocalStorage = (key: string) => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

export const clearLocalStorage = () => {
  if (typeof window !== 'undefined') {
    localStorage.clear();
  }
};

export const calculateLevel = (quizScore: number): 'Beginner' | 'Intermediate' | 'Advanced' => {
  if (quizScore >= 80) return 'Advanced';
  if (quizScore >= 60) return 'Intermediate';
  return 'Beginner';
};

export const getRandomQuote = (quotes: string[]): string => {
  return quotes[Math.floor(Math.random() * quotes.length)];
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const calculateProgress = (roadmap: RoadmapStep[]): number => {
  const completed = roadmap.filter(step => step.completed).length;
  return Math.round((completed / roadmap.length) * 100);
};

export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};
