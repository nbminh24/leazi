import React from 'react'
import { Target, Fire, Lightning, BookOpen, ArrowRight, CheckCircle, Trophy } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Hearts from '../components/Hearts'
import { units } from '../data/learningData'

export default function TodayChallengeScreen({ user, onNavigate, onSelectLesson }) {
    // Get today's recommended lessons (next 3 incomplete lessons)
    const allLessons = units.flatMap(unit =>
        unit.lessons.map(lesson => ({ ...lesson, unitId: unit.id, unitColor: unit.color }))
    )

    const todayLessons = allLessons
        .filter(lesson => !user.completedLessons.includes(lesson.id))
        .slice(0, 3)

    const dailyGoalProgress = (user.dailyProgress / user.dailyGoal) * 100

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <Text variant="small" color="textMuted">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </Text>
                    <Text variant="title" weight="bold" style={{ marginTop: 4 }}>
                        Today's Challenge
                    </Text>
                </div>
                <Hearts current={user.hearts} max={user.maxHearts} />
            </div>

            <div style={styles.content}>
                {/* Daily Goal Card */}
                <div style={styles.goalCard}>
                    <div style={styles.goalHeader}>
                        <div style={styles.goalIcon}>
                            <Target size={24} color="#3B82F6" weight="fill" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <Text variant="body" weight="bold">Daily Goal</Text>
                            <Text variant="small" color="textMuted">
                                {user.dailyProgress} / {user.dailyGoal} XP
                            </Text>
                        </div>
                        <Text variant="heading" weight="bold" style={{ color: '#3B82F6' }}>
                            {Math.round(dailyGoalProgress)}%
                        </Text>
                    </div>

                    <div style={styles.progressBar}>
                        <div style={{
                            ...styles.progressFill,
                            width: `${Math.min(dailyGoalProgress, 100)}%`,
                            background: dailyGoalProgress >= 100 ? '#10B981' : '#3B82F6'
                        }} />
                    </div>

                    {dailyGoalProgress >= 100 && (
                        <div style={styles.completedBadge}>
                            <CheckCircle size={16} color="#10B981" weight="fill" />
                            <Text variant="small" weight="bold" style={{ color: '#10B981' }}>
                                Goal completed! Amazing! 🎉
                            </Text>
                        </div>
                    )}
                </div>

                {/* Streak Card */}
                <div style={styles.streakCard}>
                    <div style={styles.streakContent}>
                        <Fire size={32} color="#EF4444" weight="fill" />
                        <div style={{ flex: 1 }}>
                            <Text variant="heading" weight="bold">
                                {user.streak} Days
                            </Text>
                            <Text variant="small" color="textMuted">Current streak</Text>
                        </div>
                        <div style={styles.bestBadge}>
                            <Trophy size={16} color="#EAB308" weight="fill" />
                            <Text variant="caption" weight="bold" style={{ color: '#EAB308' }}>
                                Best: {user.longestStreak}
                            </Text>
                        </div>
                    </div>
                </div>

                {/* Today's Lessons */}
                <div style={styles.section}>
                    <Text variant="body" weight="bold" style={{ marginBottom: 12 }}>
                        Your Lessons Today
                    </Text>

                    {todayLessons.length > 0 ? (
                        <div style={styles.lessonsList}>
                            {todayLessons.map((lesson, index) => (
                                <div
                                    key={lesson.id}
                                    style={styles.lessonCard}
                                    onClick={() => onSelectLesson(lesson.id)}
                                >
                                    <div style={{
                                        ...styles.lessonNumber,
                                        background: index === 0 ? '#FBBF24' : index === 1 ? '#3B82F6' : '#10B981'
                                    }}>
                                        <Text variant="caption" weight="bold" style={{ color: '#FFFFFF' }}>
                                            {index + 1}
                                        </Text>
                                    </div>

                                    <div style={styles.lessonInfo}>
                                        <Text variant="body" weight="bold">
                                            {lesson.title}
                                        </Text>
                                        <div style={styles.lessonMeta}>
                                            <BookOpen size={14} color="#6B7280" weight="fill" />
                                            <Text variant="small" color="textMuted">
                                                {lesson.words} words
                                            </Text>
                                            <Text variant="small" color="textMuted">•</Text>
                                            <Lightning size={14} color="#EAB308" weight="fill" />
                                            <Text variant="small" style={{ color: '#EAB308', fontWeight: 600 }}>
                                                +{lesson.xp} XP
                                            </Text>
                                        </div>
                                    </div>

                                    <ArrowRight size={20} color="#9CA3AF" weight="bold" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={styles.emptyState}>
                            <CheckCircle size={48} color="#10B981" weight="fill" />
                            <Text variant="body" weight="bold" style={{ marginTop: 12 }}>
                                All lessons completed!
                            </Text>
                            <Text variant="small" color="textMuted" style={{ marginTop: 4 }}>
                                Check back tomorrow for new challenges
                            </Text>
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div style={styles.actions}>
                    {todayLessons.length > 0 && (
                        <Button
                            variant="primary"
                            size="large"
                            onClick={() => onSelectLesson(todayLessons[0].id)}
                        >
                            Start First Lesson
                        </Button>
                    )}

                    <Button
                        variant="secondary"
                        size="medium"
                        onClick={() => onNavigate('path')}
                        style={{ marginTop: 12 }}
                    >
                        View All Lessons
                    </Button>
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: '#FAFBFC',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    goalCard: {
        padding: 20,
        background: theme.colors.white,
        borderRadius: 16,
        border: `1px solid ${theme.colors.border}`,
        marginBottom: 16,
    },
    goalHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    goalIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        background: '#EEF2FF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressBar: {
        height: 8,
        background: '#F3F4F6',
        borderRadius: 999,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 999,
        transition: 'width 0.3s ease',
    },
    completedBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 12,
        padding: '8px 12px',
        background: '#ECFDF5',
        borderRadius: 8,
    },
    streakCard: {
        padding: 16,
        background: theme.colors.white,
        borderRadius: 16,
        border: `1px solid ${theme.colors.border}`,
        marginBottom: 24,
    },
    streakContent: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    bestBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '6px 10px',
        background: '#FEF3C7',
        borderRadius: 8,
    },
    section: {
        marginBottom: 24,
    },
    lessonsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    lessonCard: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        background: theme.colors.white,
        borderRadius: 12,
        border: `1px solid ${theme.colors.border}`,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    lessonNumber: {
        width: 32,
        height: 32,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lessonInfo: {
        flex: 1,
    },
    lessonMeta: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    emptyState: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 40,
        background: theme.colors.white,
        borderRadius: 16,
        border: `1px solid ${theme.colors.border}`,
    },
    actions: {
        paddingTop: 8,
    }
}
