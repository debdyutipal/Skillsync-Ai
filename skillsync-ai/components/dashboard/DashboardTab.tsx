'use client';

import { User, RoadmapStep } from '@/lib/types';
import { calculateProgress, getGreeting } from '@/lib/utils';

interface DashboardTabProps {
  user: User;
  roadmap: RoadmapStep[];
  quote: string;
}

export default function DashboardTab({ user, roadmap, quote }: DashboardTabProps) {
  const progress = calculateProgress(roadmap);
  const greeting = getGreeting();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {greeting}, {user.fullName || 'there'}! 👋
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-4">{quote}</p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-full text-sm font-medium">
            {user.level} Level
          </span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-full text-sm font-medium">
            🔥 {user.streak} day streak
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover">
          <div className="text-4xl mb-3">🎯</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Roadmap Progress
          </h3>
          <div className="text-3xl font-bold text-blue-500">{progress}%</div>
          <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover">
          <div className="text-4xl mb-3">📚</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Weekly Goal
          </h3>
          <div className="text-3xl font-bold text-purple-500">
            {user.weeklyStudyHours} hrs
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Keep up the great work!
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover">
          <div className="text-4xl mb-3">🏆</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            Achievements
          </h3>
          <div className="text-3xl font-bold text-green-500">
            {user.badges.length}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Badges earned
          </p>
        </div>
      </div>

      {/* Next Steps */}
      {roadmap && roadmap.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Your Next Steps
          </h3>
          <div className="space-y-3">
            {roadmap.slice(0, 3).map((step) => (
              <div
                key={step.id}
                className={`p-4 rounded-lg border-2 transition ${
                  step.completed
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs font-semibold">
                        {step.phase}
                      </span>
                      {step.completed && (
                        <span className="text-green-500 text-xl">✓</span>
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.estimatedTime}
                    </p>
                  </div>
                  {step.completed ? (
                    <span className="text-3xl">✅</span>
                  ) : (
                    <span className="text-3xl opacity-30">⏳</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Task Suggestions */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
          📝 Today's Focus
        </h3>
        <ul className="space-y-2">
          <li className="flex items-center text-gray-700 dark:text-gray-300">
            <span className="mr-3">•</span>
            <span>Complete 2 DSA problems</span>
          </li>
          <li className="flex items-center text-gray-700 dark:text-gray-300">
            <span className="mr-3">•</span>
            <span>Read documentation for 30 minutes</span>
          </li>
          <li className="flex items-center text-gray-700 dark:text-gray-300">
            <span className="mr-3">•</span>
            <span>Work on your portfolio project</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
