export interface User {
  id: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  course: string;
  collegeName: string;
  currentYear: string;
  areasOfInterest: string[];
  skillsKnown: string[];
  careerGoal: string;
  weeklyStudyHours: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  onboardingCompleted: boolean;
  quizCompleted: boolean;
  createdAt: string;
  streak: number;
  badges: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export interface RoadmapStep {
  id: string;
  phase: string;
  title: string;
  topics: string[];
  estimatedTime: string;
  resources: Resource[];
  completed: boolean;
}

export interface Resource {
  title: string;
  type: 'video' | 'article' | 'course' | 'practice';
  url: string;
  difficulty: string;
}

export interface Mentor {
  id: string;
  name: string;
  expertise: string[];
  experience: string;
  available: boolean;
  rating: number;
  avatar: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface AnalyticsData {
  skillStrengths: { skill: string; level: number }[];
  weakAreas: string[];
  weeklyProgress: { day: string; hours: number }[];
  skillTimeline: { date: string; skill: string; progress: number }[];
}
