import React from 'react'
import { Lightning, BookOpen, Note, Flame, Crown, Clock, Star, Target, Repeat, Sparkle, DiamondsFour, CalendarBlank } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import XPBar from '../components/XPBar'
import IconBadge from '../components/IconBadge'

export default function ProfileScreen({ user, onBack }) {
    const stats = [
        { label: 'Total XP', value: user.totalXP.toLocaleString(), icon: Lightning, bgColor: '#FFF8E1', iconColor: '#FFC100' },
        { label: 'Lessons Done', value: user.lessonsCompleted, icon: BookOpen, bgColor: '#E8F0FF', iconColor: '#4B7BFF' },
        { label: 'Words Learned', value: user.wordsLearned, icon: Note, bgColor: '#FFE8F0', iconColor: '#FF5C8D' },
        { label: 'Current Streak', value: `${user.streak} days`, icon: Flame, bgColor: '#FFE8E8', iconColor: '#FF5C5C' },
        { label: 'Longest Streak', value: `${user.longestStreak} days`, icon: Crown, bgColor: '#FFF8E1', iconColor: '#FFB800' },
        { label: 'Time Spent', value: `${Math.floor(user.totalTimeSpent / 60)}h ${user.totalTimeSpent % 60}m`, icon: Clock, bgColor: '#F3F4F6', iconColor: '#6B7280' },
        { label: 'Perfect Lessons', value: user.perfectLessons, icon: Star, bgColor: '#FFF8E1', iconColor: '#FFD740' },
        { label: 'Accuracy', value: `${user.averageAccuracy}%`, icon: Target, bgColor: '#E8F5E9', iconColor: '#4CAF50' },
        { label: 'Practice Sessions', value: user.practiceSessionsCompleted, icon: Repeat, bgColor: '#E8F0FF', iconColor: '#7DA3FF' },
        { label: 'Quests Done', value: user.questsCompleted, icon: Sparkle, bgColor: '#FFE8F0', iconColor: '#FF8FAC' },
        { label: 'Gems Earned', value: user.gems, icon: DiamondsFour, bgColor: '#E8F0FF', iconColor: '#4B7BFF' },
        { label: 'Days Active', value: Math.floor((Date.now() - new Date(user.joinedDate)) / 86400000), icon: CalendarBlank, bgColor: '#F3F4F6', iconColor: '#6B7280' },
    ]

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>←</button>
                <Text variant="title" weight="bold">Profile</Text>
                <div style={{ width: 32 }} />
            </div>

            {/* Profile Info */}
            <div style={styles.profileSection}>
                <div style={styles.avatarLarge}>
                    <img src={user.avatar} alt="Avatar" style={{ width: 80, height: 80 }} />
                </div>
                <Text variant="lg" weight="bold" style={{ marginTop: 12 }}>
                    {user.name}
                </Text>
                <Text variant="caption" color="textMuted">
                    {user.league.charAt(0).toUpperCase() + user.league.slice(1)} League
                </Text>

                {/* XP Bar */}
                <XPBar
                    currentXP={user.xp}
                    xpToNext={user.xpToNextLevel}
                    level={user.level}
                    style={{ marginTop: 20, width: '100%' }}
                />
            </div>

            {/* Stats Grid */}
            <div style={styles.content}>
                <Text variant="body" weight="semibold" style={{ marginBottom: 16 }}>
                    Statistics
                </Text>

                <div style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <Card key={index} style={styles.statCard}>
                            <IconBadge
                                icon={stat.icon}
                                bgColor={stat.bgColor}
                                iconColor={stat.iconColor}
                                size={36}
                                iconSize={20}
                            />
                            <Text variant="lg" weight="bold" color="primary" align="center">
                                {stat.value}
                            </Text>
                            <Text variant="small" color="textMuted" align="center">
                                {stat.label}
                            </Text>
                        </Card>
                    ))}
                </div>

                {/* Daily Goal */}
                <Card style={styles.goalCard}>
                    <div style={styles.goalHeader}>
                        <Text variant="body" weight="semibold">Daily Goal</Text>
                        <Text variant="caption" color="primary" weight="bold">
                            {user.dailyProgress}/{user.dailyGoal} XP
                        </Text>
                    </div>
                    <div style={styles.goalBar}>
                        <div style={{
                            ...styles.goalFill,
                            width: `${(user.dailyProgress / user.dailyGoal) * 100}%`
                        }} />
                    </div>
                </Card>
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
    profileSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 32,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    avatarLarge: {
        width: 100,
        height: 100,
        borderRadius: 999,
        background: theme.colors.backgroundLight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `4px solid ${theme.colors.primary}`,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 10,
        marginBottom: 24,
    },
    statCard: {
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
    },
    goalCard: {
        padding: 20,
    },
    goalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    goalBar: {
        height: 12,
        background: theme.colors.primaryPale,
        borderRadius: 999,
        overflow: 'hidden',
    },
    goalFill: {
        height: '100%',
        background: theme.colors.primary,
        borderRadius: 999,
        transition: 'width 0.3s ease',
    }
}
