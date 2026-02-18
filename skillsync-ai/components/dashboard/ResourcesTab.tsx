'use client';

export default function ResourcesTab() {
  const resources = [
    {
      id: 1,
      title: 'FreeCodeCamp Web Development',
      description: 'Complete web development bootcamp',
      type: 'Course',
      difficulty: 'Beginner',
      duration: '300 hours',
      platform: 'FreeCodeCamp',
      url: 'https://www.freecodecamp.org',
    },
    {
      id: 2,
      title: 'JavaScript.info Complete Guide',
      description: 'Modern JavaScript tutorial',
      type: 'Article',
      difficulty: 'Intermediate',
      duration: '50 hours',
      platform: 'JavaScript.info',
      url: 'https://javascript.info',
    },
    {
      id: 3,
      title: 'LeetCode DSA Practice',
      description: 'Data structures and algorithms',
      type: 'Practice',
      difficulty: 'All Levels',
      duration: 'Ongoing',
      platform: 'LeetCode',
      url: 'https://leetcode.com',
    },
    {
      id: 4,
      title: 'React Official Documentation',
      description: 'Learn React from the official docs',
      type: 'Docs',
      difficulty: 'Intermediate',
      duration: '40 hours',
      platform: 'React',
      url: 'https://react.dev',
    },
    {
      id: 5,
      title: 'System Design Primer',
      description: 'Learn system design concepts',
      type: 'Course',
      difficulty: 'Advanced',
      duration: '60 hours',
      platform: 'GitHub',
      url: 'https://github.com/donnemartin/system-design-primer',
    },
    {
      id: 6,
      title: 'CS50 Introduction to Computer Science',
      description: "Harvard's intro to CS",
      type: 'Course',
      difficulty: 'Beginner',
      duration: '100 hours',
      platform: 'Harvard',
      url: 'https://cs50.harvard.edu',
    },
  ];

  const categories = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const types = ['All', 'Course', 'Article', 'Practice', 'Docs'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Learning Resources
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Curated resources to accelerate your learning
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Difficulty
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Type
            </label>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <button
                  key={type}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-purple-500 hover:text-white dark:hover:bg-purple-500 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all card-hover"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-2 ${
                    resource.type === 'Course'
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : resource.type === 'Practice'
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                      : resource.type === 'Article'
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                      : 'bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300'
                  }`}
                >
                  {resource.type}
                </span>
              </div>
              <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                {resource.difficulty}
              </span>
            </div>

            {/* Content */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              {resource.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {resource.description}
            </p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 mb-4 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex items-center">
                <span className="mr-1">⏱️</span>
                <span>{resource.duration}</span>
              </div>
              <div className="flex items-center">
                <span className="mr-1">📚</span>
                <span>{resource.platform}</span>
              </div>
            </div>

            {/* Action Button */}
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-medium transition-all transform hover:scale-105"
            >
              Start Learning →
            </a>
          </div>
        ))}
      </div>

      {/* Project Ideas */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-6 border-2 border-orange-200 dark:border-orange-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          💡 Project Ideas to Build
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-start">
            <span className="mr-2">🔹</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                Todo App with Authentication
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Practice CRUD operations and user auth
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="mr-2">🔹</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                Weather Dashboard
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Learn API integration and data visualization
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="mr-2">🔹</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                E-commerce Store
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Build a full-stack shopping experience
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="mr-2">🔹</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                Social Media Clone
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Complex state management and real-time features
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Practice Platforms */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          🎯 Practice Platforms
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'LeetCode', icon: '💻', focus: 'DSA' },
            { name: 'HackerRank', icon: '🏆', focus: 'Challenges' },
            { name: 'CodeWars', icon: '⚔️', focus: 'Kata' },
            { name: 'Frontend Mentor', icon: '🎨', focus: 'UI/UX' },
          ].map((platform) => (
            <div
              key={platform.name}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg text-center hover:shadow-xl transition card-hover"
            >
              <div className="text-3xl mb-2">{platform.icon}</div>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                {platform.name}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {platform.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
