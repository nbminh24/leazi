import React, { useState } from 'react'
import { Target, ArrowRight, CheckCircle, Fire, Trophy, MapTrifold, BookOpen, Lightning } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Hearts from '../components/Hearts'
import SimpleJourneyView from './SimpleJourneyView'
import { units } from '../data/learningData'

export default function DailyProgressPath({ user, onSelectLesson, onNavigate }) {
    const [showJourney, setShowJourney] = useState(false)
    // Get all lessons flat
    const allLessons = units.flatMap(unit =>
        unit.lessons.map(lesson => ({
            ...lesson,
            unitId: unit.id,
            unitName: unit.name,
            unitColor: unit.color,
            unitIcon: unit.icon
        }))
    )

    // Get today's lesson (next incomplete)
    const todayLesson = allLessons.find(l => !user.completedLessons.includes(l.id) && !l.locked)

    // Get next 2 lessons
    const todayIndex = allLessons.findIndex(l => l.id === todayLesson?.id)
    const upcomingLessons = allLessons.slice(todayIndex + 1, todayIndex + 3).filter(l => l)

    // Get recently completed (last 3)
    const recentlyCompleted = allLessons
        .filter(l => user.completedLessons.includes(l.id))
        .slice(-3)
        .reverse()

    // Get completed units for milestones
    const completedUnits = units.filter(unit =>
        unit.completedDate || unit.lessons.every(l => user.completedLessons.includes(l.id))
    )

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <Text variant="small" color="textMuted">Your Learning Path</Text>
                    <Text variant="title" weight="bold" style={{ marginTop: 4 }}>
                        Keep Going!
                    </Text>
                </div>
                <Hearts current={user.hearts} max={user.maxHearts} />
            </div>

            <div style={styles.content}>
                {/* Today's Lesson - BIG FOCUS */}
                {todayLesson && (
                    <div style={styles.section}>
                        <div style={styles.sectionHeader}>
                            <Target size={20} color="#3B82F6" weight="fill" />
                            <Text variant="body" weight="bold">Today's Lesson</Text>
                        </div>

                        <div style={styles.todayCard}>
                            <div style={styles.todayCardContent}>
                                <div style={{
                                    ...styles.todayIcon,
                                    background: todayLesson.unitColor || '#3B82F6'
                                }}>
                                    <BookOpen size={28} color="#FFFFFF" weight="fill" />
                                </div>

                                <div style={{ flex: 1 }}>
                                    <Text variant="caption" color="textMuted" style={{ textTransform: 'uppercase' }}>
                                        {todayLesson.unitName}
                                    </Text>
                                    <Text variant="heading" weight="bold" style={{ marginTop: 4 }}>
                                        {todayLesson.title}
                                    </Text>
                                    <div style={styles.lessonMeta}>
                                        <div style={styles.metaItem}>
                                            <BookOpen size={16} color="#6B7280" weight="fill" />
                                            <Text variant="small" color="textMuted">{todayLesson.words} words</Text>
                                        </div>
                                        <div style={styles.metaItem}>
                                            <Lightning size={16} color="#EAB308" weight="fill" />
                                            <Text variant="small" style={{ color: '#EAB308', fontWeight: 600 }}>
                                                +{todayLesson.xp} XP
                                            </Text>
                                        </div>
                                    </div>
                                </div>

                                <ArrowRight size={24} color="#3B82F6" weight="bold" />
                            </div>

                            <Button
                                variant="primary"
                                size="large"
                                onClick={() => onSelectLesson(todayLesson.id)}
                                style={{ marginTop: 16 }}
                            >
                                Start Now
                            </Button>
                        </div>
                    </div>
                )}

                {/* Coming Up */}
                {upcomingLessons.length > 0 && (
                    <div style={styles.section}>
                        <div style={styles.sectionHeader}>
                            <Text variant="body" weight="bold">Coming Up</Text>
                        </div>

                        <div style={styles.upcomingList}>
                            {upcomingLessons.map((lesson) => (
                                <div key={lesson.id} style={styles.upcomingCard}>
                                    <div style={styles.upcomingDot} />
                                    <div style={{ flex: 1 }}>
                                        <Text variant="body">{lesson.title}</Text>
                                        <Text variant="small" color="textMuted">
                                            {lesson.unitName} • {lesson.words} words
                                        </Text>
                                    </div>
                                    <Text variant="small" style={{ color: '#EAB308', fontWeight: 600 }}>
                                        +{lesson.xp} XP
                                    </Text>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Recently Completed */}
                {recentlyCompleted.length > 0 && (
                    <div style={styles.section}>
                        <div style={styles.sectionHeader}>
                            <CheckCircle size={20} color="#10B981" weight="fill" />
                            <Text variant="body" weight="bold">Recently Completed</Text>
                        </div>

                        <div style={styles.completedList}>
                            {recentlyCompleted.map((lesson) => (
                                <div key={lesson.id} style={styles.completedCard}>
                                    <CheckCircle size={18} color="#10B981" weight="fill" />
                                    <div style={{ flex: 1 }}>
                                        <Text variant="body" style={{ color: '#6B7280' }}>
                                            {lesson.title}
                                        </Text>
                                        <Text variant="small" color="textMuted">
                                            {lesson.unitName}
                                        </Text>
                                    </div>
                                    <Text variant="caption" style={{ color: '#10B981', fontWeight: 600 }}>
                                        +{lesson.xp} XP
                                    </Text>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Learning Streak */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <Fire size={20} color="#EF4444" weight="fill" />
                        <Text variant="body" weight="bold">Your Streak</Text>
                    </div>

                    <div style={styles.streakCard}>
                        <div style={styles.streakHeader}>
                            <Text variant="heading" weight="bold" style={{ fontSize: 32 }}>
                                {user.streak}
                            </Text>
                            <Text variant="small" color="textMuted">days in a row</Text>
                        </div>

                        {/* Calendar beans */}
                        <div style={styles.streakDays}>
                            {[...Array(7)].map((_, i) => {
                                const dayIndex = i - 6
                                const isToday = dayIndex === 0
                                const isCompleted = dayIndex < 0 && Math.abs(dayIndex) <= user.streak

                                return (
                                    <div key={i} style={styles.dayWrapper}>
                                        <div style={{
                                            ...styles.dayBean,
                                            background: isCompleted ? '#10B981' : isToday ? '#3B82F6' : '#F3F4F6',
                                            border: isToday ? '2px solid #3B82F6' : 'none',
                                        }}>
                                            {isCompleted && <CheckCircle size={14} color="#FFFFFF" weight="fill" />}
                                            {isToday && <Target size={14} color="#FFFFFF" weight="fill" />}
                                        </div>
                                        <Text variant="caption" color={isToday ? 'primary' : 'textMuted'}>
                                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}
                                        </Text>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Milestones */}
                {completedUnits.length > 0 && (
                    <div style={styles.section}>
                        <div style={styles.sectionHeader}>
                            <Trophy size={20} color="#EAB308" weight="fill" />
                            <Text variant="body" weight="bold">Milestones Achieved</Text>
                        </div>

                        <div style={styles.milestonesScroll}>
                            {completedUnits.map((unit) => (
                                <div key={unit.id} style={{
                                    ...styles.milestoneCard,
                                    background: unit.color,
                                }}>
                                    <CheckCircle size={20} color="#FFFFFF" weight="fill" style={styles.milestoneCheck} />
                                    <Text style={{ fontSize: 32 }}>{unit.icon}</Text>
                                    <Text variant="caption" weight="bold" style={{ color: '#FFFFFF', marginTop: 8 }}>
                                        {unit.name}
                                    </Text>
                                    {unit.completedDate && (
                                        <Text variant="small" style={{ color: '#FFFFFF', opacity: 0.9, marginTop: 4 }}>
                                            {unit.completedDate}
                                        </Text>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* View Full Journey */}
                <div style={styles.viewFullButton}>
                    <button
                        onClick={() => setShowJourney(true)}
                        style={styles.fullJourneyButton}
                    >
                        <MapTrifold size={18} weight="fill" />
                        <Text variant="body" weight="bold" style={{ marginLeft: 8 }}>
                            View Full Journey
                        </Text>
                    </button>
                </div>
            </div>

            {/* Journey Modal */}
            {showJourney && (
                <SimpleJourneyView
                    user={user}
                    onClose={() => setShowJourney(false)}
                />
            )}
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
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },

    // Today's Lesson
    todayCard: {
        padding: 20,
        background: theme.colors.white,
        borderRadius: 16,
        border: `2px solid #3B82F6`,
        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.15)',
    },
    todayCardContent: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
    },
    todayIcon: {
        width: 56,
        height: 56,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lessonMeta: {
        display: 'flex',
        gap: 16,
        marginTop: 8,
    },
    metaItem: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
    },

    // Coming Up
    upcomingList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
    },
    upcomingCard: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        background: theme.colors.white,
        borderRadius: 12,
        border: `1px solid ${theme.colors.border}`,
    },
    upcomingDot: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: '#D1D5DB',
    },

    // Recently Completed
    completedList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
    },
    completedCard: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        background: '#F0FDF4',
        borderRadius: 12,
        border: `1px solid #D1FAE5`,
    },

    // Streak
    streakCard: {
        padding: 20,
        background: theme.colors.white,
        borderRadius: 16,
        border: `1px solid ${theme.colors.border}`,
    },
    streakHeader: {
        textAlign: 'center',
        marginBottom: 16,
    },
    streakDays: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 4,
    },
    dayWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
    },
    dayBean: {
        width: 36,
        height: 36,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Milestones
    milestonesScroll: {
        display: 'flex',
        gap: 12,
        overflowX: 'auto',
        paddingBottom: 8,
    },
    milestoneCard: {
        minWidth: 100,
        padding: 16,
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    },
    milestoneCheck: {
        position: 'absolute',
        top: 8,
        right: 8,
    },

    // View Full Journey
    viewFullButton: {
        marginTop: 8,
    },
    fullJourneyButton: {
        width: '100%',
        padding: '14px 20px',
        background: theme.colors.backgroundLight,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: theme.colors.textSecondary,
        fontFamily: theme.typography.fontFamily,
        transition: 'all 0.2s ease',
    },
}
