import React from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Card from '../components/Card'

export default function LessonCompleteScreen({ onContinue, stats = {} }) {
    const {
        wordsLearned = 5,
        correctAnswers = 4,
        totalQuestions = 5,
        xpEarned = 25,
        streak = 8,
    } = stats

    const accuracy = Math.round((correctAnswers / totalQuestions) * 100)

    return (
        <div style={styles.container}>
            {/* Congrats Mascot */}
            <div style={styles.mascotContainer}>
                <img
                    src="/mascot/a bear congrat for finishing learining.png"
                    alt="Leazi Congrats"
                    style={styles.mascot}
                />
            </div>

            {/* Title */}
            <Text variant="heading" weight="bold" align="center" style={{ marginTop: 24 }}>
                Lesson Complete! 🎉
            </Text>

            <Text variant="body" color="textMuted" align="center" style={{ marginTop: 8 }}>
                Great job! Keep up the streak!
            </Text>

            {/* Stats Cards */}
            <div style={styles.statsGrid}>
                <Card style={styles.statCard}>
                    <div style={styles.statIcon}>📚</div>
                    <Text variant="heading" weight="bold" align="center" color="primary">
                        {wordsLearned}
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        Words Learned
                    </Text>
                </Card>

                <Card style={styles.statCard}>
                    <div style={styles.statIcon}>🎯</div>
                    <Text variant="heading" weight="bold" align="center" color="primary">
                        {accuracy}%
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        Accuracy
                    </Text>
                </Card>

                <Card style={styles.statCard}>
                    <div style={styles.statIcon}>⚡</div>
                    <Text variant="heading" weight="bold" align="center" color="yellow">
                        {xpEarned}
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        XP Earned
                    </Text>
                </Card>

                <Card style={styles.statCard}>
                    <div style={styles.statIcon}>🔥</div>
                    <Text variant="heading" weight="bold" align="center" color="red">
                        {streak}
                    </Text>
                    <Text variant="caption" color="textMuted" align="center">
                        Day Streak
                    </Text>
                </Card>
            </div>

            {/* Progress Info */}
            <Card style={styles.infoCard}>
                <Text variant="body" weight="medium">
                    ✨ You're doing amazing!
                </Text>
                <Text variant="caption" color="textMuted" style={{ marginTop: 8 }}>
                    Complete 2 more lessons today to reach your daily goal
                </Text>
            </Card>

            {/* Actions */}
            <div style={styles.actions}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={onContinue}
                >
                    Continue Learning
                </Button>

                <Button
                    variant="secondary"
                    size="medium"
                    onClick={onContinue}
                    style={{ marginTop: 12 }}
                >
                    Back to Home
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
        background: theme.colors.white,
        padding: 20,
        overflowY: 'auto',
    },
    mascotContainer: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: 40,
        animation: 'bounce 1s ease-in-out',
    },
    mascot: {
        width: 200,
        height: 200,
        objectFit: 'contain',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16,
        marginTop: 32,
    },
    statCard: {
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        background: theme.colors.white,
    },
    statIcon: {
        fontSize: 40,
        marginBottom: 4,
    },
    infoCard: {
        padding: 20,
        marginTop: 24,
        background: theme.colors.primaryPale,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: theme.borderRadius.lg,
    },
    actions: {
        marginTop: 32,
        paddingBottom: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    }
}
