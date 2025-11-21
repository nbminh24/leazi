// User Profile & Progress Data

export const initialUserState = {
    // Profile
    id: 1,
    name: 'Minh Nguyen',
    avatar: '/mascot/avatar.png',
    level: 12,
    xp: 750,
    xpToNextLevel: 100,
    totalXP: 2450,
    joinedDate: '2024-10-01',

    // Currency & Lives
    gems: 385,
    hearts: 4,
    maxHearts: 5,
    lastHeartRefill: Date.now(),

    // Progress & Streaks
    streak: 23,
    longestStreak: 45,
    lastLearningDate: new Date().toISOString().split('T')[0],
    dailyGoal: 100,
    dailyProgress: 75,
    weeklyGoal: 500,
    weeklyProgress: 380,

    // Learning Stats - DETAILED
    lessonsCompleted: 47,
    wordsLearned: 342,
    perfectLessons: 18,
    totalTimeSpent: 1243, // minutes (20+ hours)
    averageAccuracy: 87, // percentage
    fastestLesson: 45, // seconds
    questsCompleted: 15,
    practiceSessionsCompleted: 28,

    // Monthly Stats
    monthlyLessons: 47,
    monthlyWords: 342,
    monthlyXP: 2450,

    // Unlocked Content
    unlockedUnits: [1, 2, 3],
    completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    favoriteLessons: [3, 7, 10],

    // Review System
    weakWords: [1, 3, 7, 12, 15],
    reviewQueue: [],

    // Achievements
    achievements: [
        { id: 'first_lesson', unlocked: true, date: Date.now() },
        { id: 'week_streak', unlocked: true, date: Date.now() },
    ],

    // League
    league: 'bronze', // bronze, silver, gold, platinum, diamond
    leaguePosition: 8,
    weeklyXP: 350,

    // Shop purchases
    purchases: [
        { id: 'streak_freeze', quantity: 2 },
    ],

    // Daily Quest
    dailyQuest: {
        description: 'Complete 3 lessons',
        progress: 1,
        target: 3,
        reward: 50, // gems
        completed: false,
    },
}

// XP calculation
export function calculateXP(correctAnswers, totalQuestions, bonus = {}) {
    let xp = correctAnswers * 5 // 5 XP per correct answer

    // Perfect bonus
    if (correctAnswers === totalQuestions) {
        xp += 10
    }

    // Streak bonus
    if (bonus.streak >= 7) {
        xp += 5
    }

    // Fast completion bonus
    if (bonus.fastCompletion) {
        xp += 5
    }

    return xp
}

// Level calculation
export function calculateLevel(totalXP) {
    // XP needed: 100, 200, 300, 400... (linear for simplicity)
    return Math.floor(totalXP / 100) + 1
}

export function xpToNextLevel(currentLevel) {
    return currentLevel * 100
}

// Hearts refill
export function canRefillHeart(lastRefillTime) {
    const REFILL_INTERVAL = 5 * 60 * 1000 // 5 minutes (for demo, normally 5 hours)
    return Date.now() - lastRefillTime >= REFILL_INTERVAL
}

// Streak calculation
export function checkStreak(lastLearningDate) {
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()

    if (lastLearningDate === today) {
        return { maintained: true, increased: false }
    } else if (lastLearningDate === yesterday) {
        return { maintained: true, increased: true }
    } else {
        return { maintained: false, increased: false }
    }
}

// Achievements list
export const achievements = [
    {
        id: 'first_lesson',
        title: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🎯',
        xpReward: 10,
    },
    {
        id: 'week_streak',
        title: 'Week Warrior',
        description: 'Maintain a 7 day streak',
        icon: '🔥',
        xpReward: 50,
    },
    {
        id: 'perfect_score',
        title: 'Perfectionist',
        description: 'Get 100% on a lesson',
        icon: '⭐',
        xpReward: 25,
    },
    {
        id: 'fast_learner',
        title: 'Speed Demon',
        description: 'Complete 5 lessons in one day',
        icon: '⚡',
        xpReward: 30,
    },
    {
        id: 'night_owl',
        title: 'Night Owl',
        description: 'Learn after 10 PM',
        icon: '🦉',
        xpReward: 15,
    },
    {
        id: 'early_bird',
        title: 'Early Bird',
        description: 'Learn before 7 AM',
        icon: '🌅',
        xpReward: 15,
    },
    {
        id: 'hundred_words',
        title: 'Vocabulary Master',
        description: 'Learn 100 words',
        icon: '📚',
        xpReward: 100,
    },
    {
        id: 'month_streak',
        title: 'Consistency King',
        description: 'Maintain a 30 day streak',
        icon: '👑',
        xpReward: 200,
    },
]

// Shop items
export const shopItems = [
    {
        id: 'refill_hearts',
        name: 'Refill Hearts',
        description: 'Restore all hearts instantly',
        price: 50,
        icon: '❤️',
        type: 'consumable',
    },
    {
        id: 'streak_freeze',
        name: 'Streak Freeze',
        description: 'Protect your streak for 1 day',
        price: 100,
        icon: '🧊',
        type: 'consumable',
    },
    {
        id: 'xp_boost',
        name: '2x XP Boost',
        description: 'Double XP for 15 minutes',
        price: 150,
        icon: '⚡',
        type: 'consumable',
    },
    {
        id: 'mascot_happy',
        name: 'Happy Leazi',
        description: 'Unlock happy outfit',
        price: 500,
        icon: '🐻',
        type: 'outfit',
    },
    {
        id: 'mascot_cool',
        name: 'Cool Leazi',
        description: 'Unlock sunglasses',
        price: 500,
        icon: '😎',
        type: 'outfit',
    },
]

// Leaderboard (mock data)
export const leaderboardData = [
    { id: 1, name: 'Emma Wilson', avatar: '👩', xp: 1250, position: 1 },
    { id: 2, name: 'Alex Chen', avatar: '👨', xp: 1100, position: 2 },
    { id: 3, name: 'Sarah Lee', avatar: '👧', xp: 950, position: 3 },
    { id: 4, name: 'Mike Johnson', avatar: '👦', xp: 800, position: 4 },
    { id: 5, name: 'Lisa Park', avatar: '👩', xp: 750, position: 5 },
    { id: 6, name: 'Tom Brown', avatar: '👨', xp: 600, position: 6 },
    { id: 7, name: 'Anna Smith', avatar: '👧', xp: 500, position: 7 },
    { id: 8, name: 'You', avatar: '🐻', xp: 350, position: 8, isUser: true },
    { id: 9, name: 'John Doe', avatar: '👦', xp: 300, position: 9 },
    { id: 10, name: 'Kate White', avatar: '👩', xp: 250, position: 10 },
]

export default {
    initialUserState,
    calculateXP,
    calculateLevel,
    xpToNextLevel,
    canRefillHeart,
    checkStreak,
    achievements,
    shopItems,
    leaderboardData,
}
