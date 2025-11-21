import React from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import { leaderboardData } from '../data/userData'

export default function LeaderboardScreen({ onBack }) {
    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>←</button>
                <div>
                    <Text variant="title" weight="bold">Leaderboard</Text>
                    <Text variant="caption" color="textMuted">Bronze League</Text>
                </div>
                <div style={{ width: 32 }} />
            </div>

            {/* Top 3 Podium */}
            <div style={styles.podium}>
                {/* 2nd place */}
                <div style={styles.podiumPlace}>
                    <div style={{ ...styles.medal, ...styles.silver }}>
                        <Text variant="lg" weight="bold" color="white">2</Text>
                    </div>
                    <div style={styles.avatar}>{leaderboardData[1].avatar}</div>
                    <Text variant="caption" weight="bold" align="center">{leaderboardData[1].name}</Text>
                    <Text variant="small" color="textMuted" align="center">{leaderboardData[1].xp} XP</Text>
                </div>

                {/* 1st place */}
                <div style={{ ...styles.podiumPlace, ...styles.first }}>
                    <div style={{ ...styles.medal, ...styles.gold }}>
                        <Text variant="xl" weight="bold" color="white">👑</Text>
                    </div>
                    <div style={{ ...styles.avatar, ...styles.avatarLarge }}>{leaderboardData[0].avatar}</div>
                    <Text variant="body" weight="bold" align="center">{leaderboardData[0].name}</Text>
                    <Text variant="caption" color="textMuted" align="center">{leaderboardData[0].xp} XP</Text>
                </div>

                {/* 3rd place */}
                <div style={styles.podiumPlace}>
                    <div style={{ ...styles.medal, ...styles.bronze }}>
                        <Text variant="lg" weight="bold" color="white">3</Text>
                    </div>
                    <div style={styles.avatar}>{leaderboardData[2].avatar}</div>
                    <Text variant="caption" weight="bold" align="center">{leaderboardData[2].name}</Text>
                    <Text variant="small" color="textMuted" align="center">{leaderboardData[2].xp} XP</Text>
                </div>
            </div>

            {/* Full List */}
            <div style={styles.content}>
                {leaderboardData.slice(3).map((user) => (
                    <Card
                        key={user.id}
                        style={{
                            ...styles.userCard,
                            background: user.isUser ? theme.colors.primaryPale : theme.colors.white,
                            border: user.isUser ? `2px solid ${theme.colors.primary}` : `1px solid ${theme.colors.borderLight}`,
                        }}
                    >
                        <Text variant="lg" weight="bold" color="textTertiary" style={{ width: 40 }}>
                            {user.position}
                        </Text>
                        <div style={styles.userAvatar}>{user.avatar}</div>
                        <div style={styles.userInfo}>
                            <Text variant="body" weight="semibold">
                                {user.name} {user.isUser && '(You)'}
                            </Text>
                        </div>
                        <Text variant="body" weight="bold" color="primary">
                            {user.xp} XP
                        </Text>
                    </Card>
                ))}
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    backButton: {
        fontSize: 24,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        width: 32,
    },
    podium: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: 12,
        padding: 24,
        background: theme.colors.white,
    },
    podiumPlace: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    first: {
        transform: 'scale(1.1)',
    },
    medal: {
        width: 40,
        height: 40,
        borderRadius: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    gold: {
        background: '#FFD700',
    },
    silver: {
        background: '#C0C0C0',
    },
    bronze: {
        background: '#CD7F32',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 999,
        background: theme.colors.backgroundLight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        border: `2px solid ${theme.colors.border}`,
    },
    avatarLarge: {
        width: 64,
        height: 64,
        fontSize: 32,
        border: `3px solid ${theme.colors.yellow}`,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    userCard: {
        padding: 16,
        marginBottom: 8,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    userAvatar: {
        width: 40,
        height: 40,
        borderRadius: 999,
        background: theme.colors.backgroundLight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
    },
    userInfo: {
        flex: 1,
    }
}
