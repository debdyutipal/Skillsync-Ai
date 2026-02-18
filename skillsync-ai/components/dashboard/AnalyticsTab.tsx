'use client';

import { User } from '@/lib/types';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface AnalyticsTabProps {
  user: User;
}

export default function AnalyticsTab({ user }: AnalyticsTabProps) {
  // Mock analytics data
  const skillStrengthData = [
    { skill: 'HTML/CSS', level: 85 },
    { skill: 'JavaScript', level: 70 },
    { skill: 'React', level: 60 },
    { skill: 'Python', level: 75 },
    { skill: 'Git', level: 65 },
    { skill: 'DSA', level: 55 },
  ];

  const weeklyStudyData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 4 },
    { day: 'Fri', hours: 2 },
    { day: 'Sat', hours: 5 },
    { day: 'Sun', hours: 3.5 },
  ];

  const weakAreas = [
    { name: 'System Design', reason: 'Need more practice' },
    { name: 'Data Structures', reason: 'Solve more problems' },
    { name: 'Projects', reason: 'Build more real-world apps' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
        Your Analytics Dashboard
      </h2>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Strength Radar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Skill Strength Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={skillStrengthData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis
                dataKey="skill"
                tick={{ fill: '#6b7280', fontSize: 12 }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Level"
                dataKey="level"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Study Pattern */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Weekly Study Pattern
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyStudyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" tick={{ fill: '#6b7280' }} />
              <YAxis tick={{ fill: '#6b7280' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="hours" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Study Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
          <div className="text-2xl mb-2">📊</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Total Hours
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            21.5
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
          <div className="text-2xl mb-2">🎯</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Completed Tasks
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            15/20
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
          <div className="text-2xl mb-2">⚡</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Avg. Daily
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            3.1 hrs
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
          <div className="text-2xl mb-2">📈</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Trend
          </div>
          <div className="text-2xl font-bold text-green-500">+12%</div>
        </div>
      </div>

      {/* Areas to Focus */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          ⚠️ Areas to Focus On
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weakAreas.map((area, idx) => (
            <div
              key={idx}
              className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-500 rounded-lg"
            >
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                {area.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {area.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Consistency Tracker */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
          🔥 Consistency Score
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold text-green-600 dark:text-green-400">
              85%
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Keep it up! You're doing great
            </p>
          </div>
          <div className="text-6xl">🎉</div>
        </div>
      </div>
    </div>
  );
}
