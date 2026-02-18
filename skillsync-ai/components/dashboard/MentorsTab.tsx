'use client';

import { Mentor } from '@/lib/types';

interface MentorsTabProps {
  mentors: Mentor[];
}

export default function MentorsTab({ mentors }: MentorsTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Connect with Mentors
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Get guidance from industry experts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mentors.map((mentor) => (
          <div
            key={mentor.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all card-hover"
          >
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-20 h-20 rounded-full border-4 border-blue-100 dark:border-blue-900"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">
                    {mentor.name}
                  </h3>
                  <div className="flex items-center text-yellow-500">
                    <span className="mr-1">⭐</span>
                    <span className="text-sm font-semibold">{mentor.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {mentor.experience}
                </p>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {mentor.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Availability Status */}
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      mentor.available ? 'bg-green-500' : 'bg-gray-400'
                    }`}
                  ></span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {mentor.available ? 'Available now' : 'Currently unavailable'}
                  </span>
                </div>

                {/* Action Button */}
                <button
                  disabled={!mentor.available}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
                    mentor.available
                      ? 'bg-blue-500 hover:bg-blue-600 text-white transform hover:scale-105'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {mentor.available ? 'Request Guidance 💬' : 'Unavailable'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          💡 How Mentor Connect Works
        </h3>
        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <li className="flex items-start">
            <span className="mr-2">1️⃣</span>
            <span>Browse mentors based on their expertise and availability</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">2️⃣</span>
            <span>Click "Request Guidance" to send a mentorship request</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">3️⃣</span>
            <span>Get personalized career advice and project guidance</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">4️⃣</span>
            <span>Schedule 1-on-1 sessions to accelerate your learning</span>
          </li>
        </ul>
      </div>

      {/* Coming Soon Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">🎥</div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
            Video Sessions
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Coming Soon
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">📝</div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
            Code Reviews
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Coming Soon
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center">
          <div className="text-3xl mb-2">🎯</div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
            Mock Interviews
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Coming Soon
          </p>
        </div>
      </div>
    </div>
  );
}
