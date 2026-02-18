'use client';

import { RoadmapStep } from '@/lib/types';
import { calculateProgress } from '@/lib/utils';

interface RoadmapTabProps {
  roadmap: RoadmapStep[];
  onToggle: (id: string) => void;
}

export default function RoadmapTab({ roadmap, onToggle }: RoadmapTabProps) {
  const progress = calculateProgress(roadmap);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Your Career Roadmap
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Follow your personalized learning path
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Overall Progress
          </div>
          <div className="text-3xl font-bold text-blue-500">{progress}%</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
            style={{ width: `${progress}%` }}
          >
            {progress > 10 && (
              <span className="text-white text-xs font-bold">{progress}%</span>
            )}
          </div>
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
          <span>Start</span>
          <span>Complete</span>
        </div>
      </div>

      {/* Roadmap Steps */}
      {roadmap && roadmap.length > 0 ? (
        <div className="space-y-4">
          {roadmap.map((step, index) => (
            <div
              key={step.id}
              className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 transition-all ${
                step.completed
                  ? 'border-green-500'
                  : 'border-blue-500 hover:shadow-xl'
              }`}
            >
              <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                      Step {index + 1}: {step.phase}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      ⏱️ {step.estimatedTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Topics to Cover:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {step.topics.map((topic, idx) => (
                        <div
                          key={idx}
                          className="flex items-start text-sm text-gray-600 dark:text-gray-400"
                        >
                          <span className="mr-2 text-blue-500">✓</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  {step.resources && step.resources.length > 0 && (
                    <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        📚 Recommended Resources:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {step.resources.slice(0, 3).map((resource, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded border border-gray-200 dark:border-gray-600"
                          >
                            {resource.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="flex flex-col items-center gap-3">
                  <button
                    onClick={() => onToggle(step.id)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                      step.completed
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-500 hover:text-white'
                    }`}
                  >
                    {step.completed ? '✓ Completed' : 'Mark Complete'}
                  </button>
                  {step.completed && (
                    <span className="text-4xl animate-bounce">🎉</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-12 text-center shadow-lg">
          <div className="text-6xl mb-4">🗺️</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Your Roadmap is Being Generated
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Complete your profile to get a personalized learning path
          </p>
        </div>
      )}

      {/* Motivational Footer */}
      {roadmap && roadmap.length > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Keep Going! 💪
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {progress < 25
                  ? "You're just getting started. Great job!"
                  : progress < 50
                  ? "You're making excellent progress!"
                  : progress < 75
                  ? "You're more than halfway there!"
                  : progress < 100
                  ? "Almost there! You're doing amazing!"
                  : '🎉 Congratulations! You completed your roadmap!'}
              </p>
            </div>
            <div className="text-4xl">
              {progress < 50 ? '🚀' : progress < 100 ? '🔥' : '🏆'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
