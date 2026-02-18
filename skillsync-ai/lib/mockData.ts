import { QuizQuestion, Mentor, Achievement, RoadmapStep, Resource } from './types';

export const courseOptions = ['BCA', 'BTech', 'MCA', 'Others'];
export const yearOptions = ['1st', '2nd', '3rd', '4th'];

export const interestOptions = [
  'Web Development',
  'App Development',
  'AI / ML',
  'Data Science',
  'Cyber Security',
  'Cloud / DevOps',
  'UI/UX',
  'Competitive Programming',
];

export const skillOptions = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'C',
  'C++',
  'Java',
  'SQL',
  'Git & GitHub',
];

export const careerGoalOptions = [
  'Product-based company',
  'Service-based company',
  'Startup',
  'Research',
  'Higher Studies',
];

export const motivationalQuotes = [
  "Every expert was once a beginner. Keep learning! 🚀",
  "Your career journey starts with a single step. Let's make it count! 💪",
  "Skills + Consistency = Success. You've got this! ⭐",
  "The best time to start was yesterday. The next best time is now! 🎯",
  "Progress over perfection. Every step matters! 🌟",
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlinks and Text Markup Language',
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Web Development',
  },
  {
    id: 'q2',
    question: 'Which programming language is known as the backbone of web development?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 2,
    difficulty: 'easy',
    category: 'Web Development',
  },
  {
    id: 'q3',
    question: 'What is React?',
    options: [
      'A programming language',
      'A JavaScript library for building user interfaces',
      'A database',
      'A server framework',
    ],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Web Development',
  },
  {
    id: 'q4',
    question: 'Which of these is NOT a Python data type?',
    options: ['List', 'Dictionary', 'Array', 'Tuple'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'Python',
  },
  {
    id: 'q5',
    question: 'What does API stand for?',
    options: [
      'Application Programming Interface',
      'Advanced Programming Integration',
      'Automated Process Integration',
      'Application Process Interface',
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'General',
  },
];

export const mentors: Mentor[] = [
  {
    id: 'm1',
    name: 'Priya Sharma',
    expertise: ['Web Development', 'React', 'Node.js'],
    experience: '5 years at Google',
    available: true,
    rating: 4.8,
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=0ea5e9&color=fff',
  },
  {
    id: 'm2',
    name: 'Rahul Kumar',
    expertise: ['Data Science', 'Machine Learning', 'Python'],
    experience: '4 years at Microsoft',
    available: true,
    rating: 4.9,
    avatar: 'https://ui-avatars.com/api/?name=Rahul+Kumar&background=8b5cf6&color=fff',
  },
  {
    id: 'm3',
    name: 'Ananya Patel',
    expertise: ['UI/UX Design', 'Figma', 'Product Design'],
    experience: '6 years at Amazon',
    available: false,
    rating: 4.7,
    avatar: 'https://ui-avatars.com/api/?name=Ananya+Patel&background=ec4899&color=fff',
  },
  {
    id: 'm4',
    name: 'Vikram Singh',
    expertise: ['Cloud', 'DevOps', 'AWS'],
    experience: '7 years at Adobe',
    available: true,
    rating: 4.9,
    avatar: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=10b981&color=fff',
  },
];

export const achievements: Achievement[] = [
  {
    id: 'a1',
    title: 'First Steps',
    description: 'Complete your profile setup',
    icon: '🎯',
    unlocked: false,
  },
  {
    id: 'a2',
    title: 'Quiz Master',
    description: 'Score 80% or higher in skill assessment',
    icon: '🏆',
    unlocked: false,
  },
  {
    id: 'a3',
    title: 'Week Warrior',
    description: 'Maintain a 7-day study streak',
    icon: '🔥',
    unlocked: false,
  },
  {
    id: 'a4',
    title: 'Project Pioneer',
    description: 'Complete your first project milestone',
    icon: '🚀',
    unlocked: false,
  },
  {
    id: 'a5',
    title: 'Consistent Learner',
    description: 'Study for 30 days straight',
    icon: '⭐',
    unlocked: false,
  },
];

const webDevResources: Resource[] = [
  {
    title: 'FreeCodeCamp Web Development',
    type: 'course',
    url: '#',
    difficulty: 'Beginner',
  },
  {
    title: 'JavaScript.info',
    type: 'article',
    url: '#',
    difficulty: 'Intermediate',
  },
  {
    title: 'React Official Tutorial',
    type: 'course',
    url: '#',
    difficulty: 'Intermediate',
  },
];

export const generateRoadmap = (interests: string[], level: string): RoadmapStep[] => {
  const roadmap: RoadmapStep[] = [
    {
      id: 'step1',
      phase: 'Foundation',
      title: 'Build Strong Fundamentals',
      topics: [
        'Programming basics',
        'Data structures introduction',
        'Problem-solving techniques',
        'Git and version control',
      ],
      estimatedTime: '4-6 weeks',
      resources: webDevResources,
      completed: false,
    },
    {
      id: 'step2',
      phase: 'Core Skills',
      title: 'Master Core Technologies',
      topics: interests.slice(0, 3).map(interest => `${interest} fundamentals`),
      estimatedTime: '8-12 weeks',
      resources: webDevResources,
      completed: false,
    },
    {
      id: 'step3',
      phase: 'Projects',
      title: 'Build Real-World Projects',
      topics: [
        'Personal portfolio website',
        'Full-stack application',
        'Open source contribution',
        'Team collaboration project',
      ],
      estimatedTime: '10-14 weeks',
      resources: webDevResources,
      completed: false,
    },
    {
      id: 'step4',
      phase: 'Internships',
      title: 'Gain Industry Experience',
      topics: [
        'Resume building',
        'LinkedIn optimization',
        'Apply to internships',
        'Interview preparation',
      ],
      estimatedTime: '4-8 weeks',
      resources: webDevResources,
      completed: false,
    },
    {
      id: 'step5',
      phase: 'Interview Prep',
      title: 'Ace Technical Interviews',
      topics: [
        'DSA problem solving',
        'System design basics',
        'Behavioral questions',
        'Mock interviews',
      ],
      estimatedTime: '6-10 weeks',
      resources: webDevResources,
      completed: false,
    },
  ];

  return roadmap;
};
