'use client';

import { useState } from 'react';
import { User } from '@/lib/types';
import {
  courseOptions,
  yearOptions,
  interestOptions,
  skillOptions,
  careerGoalOptions,
} from '@/lib/mockData';

interface OnboardingModalProps {
  user: User;
  onComplete: (updatedUser: User) => void;
}

export default function OnboardingModal({ user, onComplete }: OnboardingModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: user.phoneNumber || '',
    course: '',
    collegeName: '',
    currentYear: '',
    areasOfInterest: [] as string[],
    skillsKnown: [] as string[],
    careerGoal: '',
    weeklyStudyHours: 10,
  });

  const toggleSelection = (array: string[], item: string) => {
    return array.includes(item)
      ? array.filter((i) => i !== item)
      : [...array, item];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedUser: User = {
      ...user,
      ...formData,
      onboardingCompleted: true,
    };

    onComplete(updatedUser);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full my-8 animate-slide-up">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Let's Get Started! 🚀
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Tell us about yourself to personalize your learning journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Anurag Sharma"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, phoneNumber: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            {/* Course Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Course *
                </label>
                <select
                  required
                  value={formData.course}
                  onChange={(e) =>
                    setFormData({ ...formData, course: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Course</option>
                  {courseOptions.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Current Year *
                </label>
                <select
                  required
                  value={formData.currentYear}
                  onChange={(e) =>
                    setFormData({ ...formData, currentYear: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Year</option>
                  {yearOptions.map((year) => (
                    <option key={year} value={year}>
                      {year} Year
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                College Name *
              </label>
              <input
                type="text"
                required
                value={formData.collegeName}
                onChange={(e) =>
                  setFormData({ ...formData, collegeName: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Your College Name"
              />
            </div>

            {/* Areas of Interest */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Areas of Interest * (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        areasOfInterest: toggleSelection(
                          formData.areasOfInterest,
                          interest
                        ),
                      })
                    }
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                      formData.areasOfInterest.includes(interest)
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Known */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Skills You Know * (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {skillOptions.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        skillsKnown: toggleSelection(formData.skillsKnown, skill),
                      })
                    }
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                      formData.skillsKnown.includes(skill)
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Career Goal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Career Goal *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {careerGoalOptions.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, careerGoal: goal })
                    }
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition ${
                      formData.careerGoal === goal
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Weekly Study Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Weekly Study Hours Available: {formData.weeklyStudyHours} hours
              </label>
              <input
                type="range"
                min="5"
                max="40"
                value={formData.weeklyStudyHours}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    weeklyStudyHours: parseInt(e.target.value),
                  })
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>5 hrs</span>
                <span>40 hrs</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={
                !formData.fullName ||
                !formData.course ||
                !formData.currentYear ||
                !formData.collegeName ||
                formData.areasOfInterest.length === 0 ||
                formData.skillsKnown.length === 0 ||
                !formData.careerGoal
              }
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 rounded-lg transition transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Analyze My Profile 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
