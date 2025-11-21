# Leazi - Full Duolingo Clone 🐻

Learn English with your lazy companion! Complete gamification system.

## ✨ Features

### 🎮 **Complete Gamification**
- ❤️ **Hearts System** - 5 lives, lose hearts on mistakes
- ⚡ **XP & Levels** - Earn XP, level up, track progress
- � **Leaderboards** - Weekly leagues (Bronze, Silver, Gold...)
- 💎 **Gems & Shop** - Currency system, buy power-ups
- 🎯 **Achievements** - Unlock badges, collect rewards
- ✨ **Daily Quests** - Bonus missions with gem rewards

### 📚 **Learning System**
- 🗺️ **Lesson Path** - Unit progression like Duolingo
- � **5+ Question Types** - Translate, listening, fill-blank, matching, arrange
- 🔄 **Practice Mode** - Review weak words
- 📊 **Smart Review** - Spaced repetition system
- 🎯 **Progress Tracking** - Detailed stats & analytics

### 🐻 **Companion Personality**
- 💬 **Speech Bubbles** - Dynamic messages based on context
- 🎭 **Mascot Reactions** - Happy, sad, excited expressions
- 🤗 **Encouragement** - Motivational messages
- 📱 **Always Present** - Your learning buddy on every screen

## 📱 Screens (10 screens)

1. **Welcome Screen** - Onboarding với mascot
2. **Home/Dashboard** - XP bar, streak, daily quest, companion
3. **Lesson Path** - Unit tree với locked/unlocked progression
4. **Learning Screen** - 5+ question types, hearts system
5. **Lesson Complete** - Stats, XP earned, celebration
6. **Shop** - Buy gems, power-ups, mascot outfits
7. **Leaderboard** - Weekly league rankings
8. **Profile** - Stats, achievements, progress
9. **Practice Mode** - Review weak words
10. **Out of Hearts** - Refill or wait screen

## 🎨 **Design System**

- **Phosphor Icons** - Clean, minimalist icons with colored badges
- **Icon Badges** - Circular backgrounds with pastel colors
- **Nunito Font** - Friendly & readable typography
- **Rounded Corners** - 16-32px border radius
- **No Shadows** - Flat, clean design
- **iPhone 16 Pro Max** - 430x932px viewport
- **Full Mock Data** - 47 lessons, 342 words, 23-day streak

### **Icon Style**
Icons use **Phosphor React** with circular colored backgrounds:
```jsx
<IconBadge 
  icon={Flame} 
  bgColor="#FFE8E8" 
  iconColor="#FF5C5C" 
  size={40} 
  iconSize={24} 
/>
```

Inspired by modern iOS/health apps with clean, minimalist aesthetics.

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Theme 🎨

### Colors
- **Primary**: `#3E73F9` (vibrant blue)
- **Secondary**: `#FF6B9D` (playful pink)
- **Yellow**: `#FFC100` (energetic)
- **Gradients**: Blue, Pink, Yellow, Success

### Typography
- **Font**: Nunito (rounded, friendly)
- **Sizes**: 12, 14, 16, 22, 36, 48
- **Weights**: 300, 400, 600, 700, 800

### Design Language
- **Border Radius**: 8-40px (super rounded!)
- **Shadows**: Colored soft shadows
- **Animations**: Spring physics & bounce
- **Spacing**: Generous & breathable

## Project Structure

```
src/
├── components/      # Reusable UI components
│   ├── MobileFrame.jsx
│   ├── Button.jsx
│   ├── Text.jsx
│   ├── Card.jsx
│   ├── Header.jsx
│   └── ProgressBar.jsx
├── screens/         # App screens
│   ├── WelcomeScreen.jsx
│   ├── HomeScreen.jsx
│   ├── LearningScreen.jsx
│   └── LessonCompleteScreen.jsx
├── theme.js         # Theme configuration
├── App.jsx          # Main app
└── main.jsx         # Entry point
```

## Future Enhancements

- [ ] More question types (matching, fill-in-blank)
- [ ] Chat with Leazi bot
- [ ] Spaced repetition review
- [ ] Achievements & leaderboard
- [ ] Offline support

---

Made with ❤️ for lazy learners
