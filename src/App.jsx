import React, { useState } from 'react'
import MobileFrame from './components/MobileFrame'
import ScreenNavigator from './components/ScreenNavigator'
import WelcomeScreen from './screens/WelcomeScreen'
import GoalSettingScreen from './screens/GoalSettingScreen'
import TodayChallengeScreen from './screens/TodayChallengeScreen'
import EnhancedHomeScreen from './screens/EnhancedHomeScreen'
import DailyProgressPath from './screens/DailyProgressPath'
import ConquestTimelinePath from './screens/ConquestTimelinePath'
import LessonPathScreen from './screens/LessonPathScreen'
import EnhancedLearningScreen from './screens/EnhancedLearningScreen'
import LessonCompleteScreen from './screens/LessonCompleteScreen'
import PracticeScreen from './screens/PracticeScreen'
import ChatScreen from './screens/ChatScreen'
import ShopScreen from './screens/ShopScreen'
import LeaderboardScreen from './screens/LeaderboardScreen'
import EnhancedProfileScreen from './screens/EnhancedProfileScreen'
import TestScreen from './screens/TestScreen'
import { initialUserState, calculateXP } from './data/userData'
import { generateQuestions } from './data/learningData'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error }
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error:', error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: 40, textAlign: 'center' }}>
                    <h1>Something went wrong</h1>
                    <p>{this.state.error?.message}</p>
                    <button onClick={() => window.location.reload()}>Reload</button>
                </div>
            )
        }
        return this.props.children
    }
}

function App() {
    const [currentScreen, setCurrentScreen] = useState('home')
    const [user, setUser] = useState(initialUserState)
    const [currentLesson, setCurrentLesson] = useState(null)
    const [lessonResults, setLessonResults] = useState(null)

    // Handle lesson completion
    const handleLessonComplete = (results) => {
        const xpEarned = calculateXP(results.correctAnswers, results.totalQuestions, {
            streak: user.streak,
            fastCompletion: results.timeSpent < 60
        })

        setLessonResults({ ...results, xpEarned })

        // Update user state
        setUser(prev => ({
            ...prev,
            xp: prev.xp + xpEarned,
            totalXP: prev.totalXP + xpEarned,
            lessonsCompleted: prev.lessonsCompleted + 1,
            completedLessons: [...prev.completedLessons, currentLesson],
            wordsLearned: prev.wordsLearned + results.wordsLearned,
            dailyProgress: prev.dailyProgress + xpEarned,
        }))

        setCurrentScreen('complete')
    }

    // Handle shop purchase
    const handleBuy = (itemId) => {
        const item = require('./data/userData').shopItems.find(i => i.id === itemId)
        if (user.gems >= item.price) {
            setUser(prev => ({
                ...prev,
                gems: prev.gems - item.price,
                purchases: [...prev.purchases, { id: itemId, quantity: 1 }]
            }))

            // Apply item effects
            if (itemId === 'refill_hearts') {
                setUser(prev => ({ ...prev, hearts: prev.maxHearts }))
            }
        }
    }

    // Start lesson
    const handleStartLesson = (lessonId) => {
        setCurrentLesson(lessonId)
        setCurrentScreen('learning')
    }

    const renderScreen = () => {
        switch (currentScreen) {
            case 'test':
                return <TestScreen />

            case 'welcome':
                return <WelcomeScreen onStart={() => setCurrentScreen('goal')} />

            case 'goal':
                return (
                    <GoalSettingScreen
                        onSetGoal={(goal) => {
                            setUser(prev => ({ ...prev, dailyGoal: goal }))
                            setCurrentScreen('home')
                        }}
                        onSkip={() => setCurrentScreen('home')}
                    />
                )

            case 'home':
                return (
                    <TodayChallengeScreen
                        user={user}
                        onSelectLesson={handleStartLesson}
                        onNavigate={setCurrentScreen}
                    />
                )

            case 'path':
                return (
                    <DailyProgressPath
                        user={user}
                        onSelectLesson={handleStartLesson}
                        onNavigate={setCurrentScreen}
                    />
                )

            case 'conquest':
                return (
                    <ConquestTimelinePath
                        user={user}
                        onSelectLesson={handleStartLesson}
                        onNavigate={setCurrentScreen}
                    />
                )

            case 'learning':
                return (
                    <EnhancedLearningScreen
                        questions={generateQuestions(currentLesson || 1)}
                        user={user}
                        onComplete={handleLessonComplete}
                        onBack={() => setCurrentScreen('path')}
                        onLoseHeart={() => setUser(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }))}
                    />
                )

            case 'complete':
                return (
                    <LessonCompleteScreen
                        onContinue={() => setCurrentScreen('path')}
                        stats={lessonResults || {
                            correctAnswers: 8,
                            totalQuestions: 10,
                            wordsLearned: 10,
                            timeSpent: 120,
                            xpEarned: 50
                        }}
                    />
                )

            case 'shop':
                return (
                    <ShopScreen
                        user={user}
                        onBuy={handleBuy}
                        onBack={() => setCurrentScreen('path')}
                    />
                )

            case 'leaderboard':
                return <LeaderboardScreen onBack={() => setCurrentScreen('path')} />

            case 'profile':
                return <EnhancedProfileScreen user={user} onBack={() => setCurrentScreen('path')} />

            case 'practice':
                return (
                    <PracticeScreen
                        user={user}
                        onComplete={(results) => setCurrentScreen('path')}
                        onBack={() => setCurrentScreen('path')}
                    />
                )

            case 'chat':
                return <ChatScreen onBack={() => setCurrentScreen('path')} />

            default:
                return <WelcomeScreen onStart={() => setCurrentScreen('goal')} />
        }
    }

    return (
        <ErrorBoundary>
            <MobileFrame>
                {renderScreen()}
            </MobileFrame>
            <ScreenNavigator
                currentScreen={currentScreen}
                onNavigate={setCurrentScreen}
            />
        </ErrorBoundary>
    )
}

export default App
