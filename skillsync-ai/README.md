# SkillSync AI - Student Career Guide

A modern, responsive web application for students to discover their career path with AI-powered guidance.

## 🚀 Features

- ✅ **Authentication Flow** - Clean signup/login with Google integration
- ✅ **Mandatory Onboarding** - Comprehensive profile setup for personalized experience
- ✅ **Skill Assessment Quiz** - Adaptive quiz to determine skill level
- ✅ **Personalized Dashboard** - Track progress, streaks, and achievements
- ✅ **Analytics Dashboard** - Visual insights into skill strengths and study patterns
- ✅ **AI-Generated Roadmap** - Step-by-step career path based on interests
- ✅ **Mentor Connect** - Browse and connect with industry mentors
- ✅ **Resources Hub** - Curated learning materials and practice platforms
- ✅ **Profile Management** - Edit profile and download career reports
- ✅ **Dark/Light Mode** - Beautiful themes for day and night
- ✅ **Fully Responsive** - Works perfectly on mobile, tablet, and desktop

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd skillsync-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### First Time Setup

1. **Sign In/Sign Up**
   - Use any email and password for demo
   - Or click "Sign in with Google" for instant access

2. **Complete Onboarding**
   - Fill in your personal details
   - Select your areas of interest
   - Choose skills you know
   - Set your career goals
   - Click "Analyze My Profile 🚀"

3. **Take Quiz (Optional)**
   - Answer 5 questions to assess your level
   - Or skip and manually select your level

4. **Explore Dashboard**
   - Track your progress
   - View personalized roadmap
   - Connect with mentors
   - Access learning resources

## 📁 Project Structure

```
skillsync-ai/
├── app/
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── dashboard/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── dashboard/
│   │   ├── Navbar.tsx
│   │   ├── DashboardTab.tsx
│   │   ├── AnalyticsTab.tsx
│   │   ├── RoadmapTab.tsx
│   │   ├── MentorsTab.tsx
│   │   ├── ResourcesTab.tsx
│   │   └── ProfileTab.tsx
│   └── modals/
│       ├── OnboardingModal.tsx
│       └── QuizModal.tsx
├── lib/
│   ├── types.ts
│   ├── mockData.ts
│   └── utils.ts
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Features Breakdown

### Authentication
- Email/Password login
- Google OAuth integration (mock)
- Session management with localStorage

### Onboarding Modal
- Multi-step form
- Course and year selection
- Multi-select interests and skills
- Career goal selection
- Weekly study hours slider

### Skill Assessment
- 5 adaptive questions
- Score-based level calculation
- Skip option available

### Dashboard
- Personalized greeting
- Progress metrics
- Upcoming tasks
- Streak tracking

### Analytics
- Skill strength radar chart
- Weekly study bar chart
- Focus area recommendations

### Roadmap
- 5-phase career progression
- Expandable step details
- Progress tracking
- Mark as complete functionality

### Mentors
- Mentor profiles with expertise
- Availability status
- Rating system
- Request guidance CTA

### Resources
- Categorized learning materials
- Difficulty levels
- Direct access links

### Profile
- View and edit personal info
- Display selected skills and interests
- Download career report

## 🔧 Customization

### Adding New Courses
Edit `lib/mockData.ts`:
```typescript
export const courseOptions = ['BCA', 'BTech', 'MCA', 'MBA', 'Your Course'];
```

### Adding New Skills
```typescript
export const skillOptions = ['HTML', 'CSS', 'Your Skill'];
```

### Modifying Roadmap Phases
Adjust the `generateRoadmap` function in `lib/mockData.ts`

### Theme Colors
Update `tailwind.config.js` to change the color scheme

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
Build the production app:
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Design inspiration from modern SaaS platforms
- Mock data for demonstration purposes
- Built with ❤️ for students

## 📞 Support

For support, email support@skillsync.ai or join our Slack channel.

---

Made with 💙 by SkillSync AI Team
