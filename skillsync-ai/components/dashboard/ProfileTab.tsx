'use client';

import { User } from '@/lib/types';

interface ProfileTabProps {
  user: User;
}

export default function ProfileTab({ user }: ProfileTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
        Your Profile
      </h2>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
          {/* Avatar */}
          <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl md:text-5xl font-bold shadow-lg">
            {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {user.fullName || 'User'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {user.email}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                {user.level} Level
              </span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                {user.course} - {user.currentYear} Year
              </span>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                🔥 {user.streak} Day Streak
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Details */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
              <span className="mr-2">👤</span>
              Personal Details
            </h4>
            
            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Phone Number
              </label>
              <p className="text-gray-900 dark:text-white font-medium">
                {user.phoneNumber || 'Not provided'}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                College
              </label>
              <p className="text-gray-900 dark:text-white font-medium">
                {user.collegeName || 'Not specified'}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Weekly Study Hours
              </label>
              <p className="text-gray-900 dark:text-white font-medium">
                {user.weeklyStudyHours} hours
              </p>
            </div>
          </div>

          {/* Career Goal */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
              <span className="mr-2">🎯</span>
              Career Information
            </h4>
            
            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Career Goal
              </label>
              <p className="text-gray-900 dark:text-white font-medium">
                {user.careerGoal || 'Not specified'}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Quiz Completed
              </label>
              <p className="text-gray-900 dark:text-white font-medium">
                {user.quizCompleted ? '✅ Yes' : '❌ No'}
              </p>
            </div>
          </div>
        </div>

        {/* Areas of Interest */}
        <div className="mt-6">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <span className="mr-2">💡</span>
            Areas of Interest
          </h4>
          <div className="flex flex-wrap gap-2">
            {user.areasOfInterest && user.areasOfInterest.length > 0 ? (
              user.areasOfInterest.map((interest, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-medium"
                >
                  {interest}
                </span>
              ))
            ) : (
              <span className="text-gray-600 dark:text-gray-400 text-sm">
                No interests selected
              </span>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-6">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <span className="mr-2">⚡</span>
            Skills & Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {user.skillsKnown && user.skillsKnown.length > 0 ? (
              user.skillsKnown.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-medium"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-gray-600 dark:text-gray-400 text-sm">
                No skills added
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
            📄 Download Career Report
          </button>
          <button className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-all">
            ✏️ Edit Profile
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🏆</span>
          Achievements & Badges
        </h3>
        
        {user.badges && user.badges.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {user.badges.map((badge, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-4 text-center border-2 border-yellow-300 dark:border-yellow-700"
              >
                <div className="text-4xl mb-2">🏅</div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {badge}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-600 dark:text-gray-400">
              Complete tasks to earn your first badge!
            </p>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">📊</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {user.streak}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Day Streak</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">⭐</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {user.badges.length}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Badges</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">📚</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {user.skillsKnown?.length || 0}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Skills</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">🎯</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {user.level}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Level</p>
        </div>
      </div>
    </div>
  );
}
