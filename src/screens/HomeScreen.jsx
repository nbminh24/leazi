import React, { useState } from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Card from '../components/Card'

export default function HomeScreen({ onStartLesson }) {
    const [streak, setStreak] = useState(7)
    const [todayGoal, setTodayGoal] = useState(3)
    const [todayCompleted, setTodayCompleted] = useState(1)

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <Text variant="title" weight="bold">Leazi</Text>
                    <div style={styles.badge}>
                        <Text variant="small" weight="medium" color="white">PLUS</Text>
                    </div>
                </div>
                <div style={styles.headerRight}>
                    <div style={styles.iconButton}>⚙️</div>
                </div>
            </div>

            {/* Streak & Goals */}
            <div style={styles.stats}>
                <Card style={styles.statCard}>
                    <Text variant="heading" weight="bold" align="center" color="primary">
                        {streak}
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        Day Streak 🔥
                    </Text>
                </Card>

                <Card style={styles.statCard}>
                    <Text variant="heading" weight="bold" align="center" color="yellow">
                        {todayCompleted}/{todayGoal}
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        Today's Goal
                    </Text>
                </Card>
            </div>

            {/* Mascot & Message */}
            <div style={styles.mascotSection}>
                <img
                    src="/mascot/a bear say hi.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
                <Text variant="body" weight="medium" align="center" style={{ marginTop: 16 }}>
                    Ready for today's lesson?
                </Text>
            </div>

            {/* Lesson Cards */}
            <div style={styles.lessons}>
                <Text variant="title" weight="semibold" style={{ marginBottom: 16 }}>
                    Continue Learning
                </Text>

                <Card onClick={onStartLesson} style={styles.lessonCard}>
                    <div style={styles.lessonContent}>
                        <div style={styles.lessonIcon}>📚</div>
                        <div style={styles.lessonInfo}>
                            <Text variant="body" weight="semibold">Basic Greetings</Text>
                            <Text variant="caption" color="textMuted">5 new words</Text>
                        </div>
                        <div style={styles.arrow}>›</div>
                    </div>
                    <div style={styles.progressBar}>
                        <div style={{
                            ...styles.progressFill,
                            width: '60%'
                        }} />
                    </div>
                </Card>

                <Card style={{ ...styles.lessonCard, opacity: 0.6 }}>
                    <div style={styles.lessonContent}>
                        <div style={styles.lessonIcon}>🎯</div>
                        <div style={styles.lessonInfo}>
                            <Text variant="body" weight="semibold">Daily Practice</Text>
                            <Text variant="caption" color="textMuted">Complete 3 lessons to unlock</Text>
                        </div>
                        <div style={styles.lockIcon}>🔒</div>
                    </div>
                </Card>
            </div>

            {/* Start Button */}
            <div style={styles.footer}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={onStartLesson}
                >
                    Start Lesson
                </Button>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: theme.colors.background,
    },
    header: {
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 20,
        paddingRight: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    headerLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    badge: {
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 6,
        paddingBottom: 6,
        background: theme.colors.primary,
        borderRadius: 999,
    },
    headerRight: {
        display: 'flex',
        gap: 12,
    },
    iconButton: {
        width: 24,
        height: 24,
        cursor: 'pointer',
    },
    stats: {
        display: 'flex',
        gap: 12,
        padding: 20,
    },
    statCard: {
        flex: 1,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        background: theme.colors.white,
    },
    mascotSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 20,
    },
    mascot: {
        width: 140,
        height: 140,
        objectFit: 'contain',
    },
    lessons: {
        flex: 1,
        padding: 20,
    },
    lessonCard: {
        marginBottom: 16,
        padding: 20,
    },
    lessonContent: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    lessonIcon: {
        fontSize: 40,
    },
    lessonInfo: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    arrow: {
        fontSize: 24,
        color: theme.colors.textMuted,
    },
    lockIcon: {
        fontSize: 20,
    },
    progressBar: {
        height: 8,
        background: theme.colors.primaryPale,
        borderRadius: 999,
        marginTop: 16,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        background: theme.colors.primary,
        borderRadius: 999,
        transition: 'width 0.3s ease',
    },
    footer: {
        padding: 20,
        paddingBottom: 10,
    }
}
