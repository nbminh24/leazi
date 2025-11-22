import React from 'react'
import { Lightning, BookOpen, Note, Flame, Crown, Clock, Star, Target, Repeat, Sparkle, DiamondsFour, CalendarBlank, Trophy, Medal, Rocket, CheckCircle, Lock } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import XPBar from '../components/XPBar'

export default function EnhancedProfileScreen({ user, onBack }) {
    // Achievement badges data
    const badges = [
        {
            id: 'streak_7',
            name: '7 Day Streak',
            description: 'Learn 7 days in a row',
            icon: Flame,
            color: '#EF4444',
            unlocked: user.longestStreak >= 7,
            progress: Math.min(user.streak, 7),
            goal: 7,
        },
        {
            id: 'streak_30',
            name: '30 Day Streak',
            description: 'Learn 30 days in a row',
            icon: Flame,
            color: '#F59E0B',
            unlocked: user.longestStreak >= 30,
            progress: Math.min(user.longestStreak, 30),
            goal: 30,
        },
        {
            id: 'words_100',
            name: '100 Words',
            description: 'Learn 100 words',
            icon: Note,
            color: '#EC4899',
            unlocked: user.wordsLearned >= 100,
            progress: Math.min(user.wordsLearned, 100),
            goal: 100,
        },
        {
            id: 'words_500',
            name: '500 Words',
            description: 'Learn 500 words',
            icon: BookOpen,
            color: '#8B5CF6',
            unlocked: user.wordsLearned >= 500,
            progress: Math.min(user.wordsLearned, 500),
            goal: 500,
        },
        {
            id: 'lessons_10',
            name: '10 Lessons',
            description: 'Complete 10 lessons',
            icon: CheckCircle,
            color: '#10B981',
            unlocked: user.lessonsCompleted >= 10,
            progress: Math.min(user.lessonsCompleted, 10),
            goal: 10,
        },
        {
            id: 'lessons_50',
            name: '50 Lessons',
            description: 'Complete 50 lessons',
            icon: Trophy,
            color: '#3B82F6',
            unlocked: user.lessonsCompleted >= 50,
            progress: Math.min(user.lessonsCompleted, 50),
            goal: 50,
        },
        {
            id: 'perfect_5',
            name: 'Perfectionist',
            description: '5 perfect lessons',
            icon: Star,
            color: '#FBBF24',
            unlocked: user.perfectLessons >= 5,
            progress: Math.min(user.perfectLessons, 5),
            goal: 5,
        },
        {
            id: 'xp_1000',
            name: 'XP Master',
            description: 'Earn 1000 XP',
            icon: Lightning,
            color: '#EAB308',
            unlocked: user.totalXP >= 1000,
            progress: Math.min(user.totalXP, 1000),
            goal: 1000,
        },
        {
            id: 'accuracy_90',
            name: 'Sharp Shooter',
            description: '90% accuracy',
            icon: Target,
            color: '#06B6D4',
            unlocked: user.averageAccuracy >= 90,
            progress: Math.min(user.averageAccuracy, 90),
            goal: 90,
        },
    ]

    const unlockedBadges = badges.filter(b => b.unlocked)
    const lockedBadges = badges.filter(b => !b.unlocked)

    // Visual stats with big numbers
    const visualStats = [
        {
            label: 'Day Streak',
            value: user.streak,
            icon: Flame,
            color: '#EF4444',
            bgColor: '#FEE2E2',
        },
        {
            label: 'Words Learned',
            value: user.wordsLearned,
            icon: Note,
            color: '#EC4899',
            bgColor: '#FCE7F3',
        },
        {
            label: 'Lessons Done',
            value: user.lessonsCompleted,
            icon: BookOpen,
            color: '#3B82F6',
            bgColor: '#DBEAFE',
        },
        {
            label: 'Accuracy',
            value: `${user.averageAccuracy}%`,
            icon: Target,
            color: '#10B981',
            bgColor: '#D1FAE5',
        },
    ]

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>←</button>
                <Text variant="title" weight="bold">Profile</Text>
                <div style={{ width: 32 }} />
            </div>

            <div style={styles.content}>
                {/* Profile Card */}
                <Card style={styles.profileCard}>
                    <div style={styles.avatarLarge}>
                        <img src={user.avatar} alt="Avatar" style={{ width: 60, height: 60 }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <Text variant="body" weight="bold" style={{ fontSize: 18 }}>
                            {user.name}
                        </Text>
                        <Text variant="small" color="textMuted" style={{ marginTop: 2 }}>
                            {user.league.charAt(0).toUpperCase() + user.league.slice(1)} League
                        </Text>
                        <XPBar
                            currentXP={user.xp}
                            xpToNext={user.xpToNextLevel}
                            level={user.level}
                            style={{ marginTop: 8 }}
                        />
                    </div>
                </Card>

                {/* Visual Statistics */}
                <div style={styles.section}>
                    <Text variant="body" weight="bold" style={{ marginBottom: 12 }}>
                        📊 Your Progress
                    </Text>
                    <div style={styles.visualStatsGrid}>
                        {visualStats.map((stat, index) => (
                            <HighlightStat key={index} stat={stat} />
                        ))}
                    </div>
                </div>

                {/* Achievements */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <Text variant="body" weight="bold">
                            🏆 Achievements
                        </Text>
                        <Text variant="caption" color="primary" weight="bold">
                            {unlockedBadges.length}/{badges.length}
                        </Text>
                    </div>

                    {/* Unlocked Badges */}
                    {unlockedBadges.length > 0 && (
                        <>
                            <Text variant="caption" color="textMuted" style={{ marginBottom: 8 }}>
                                Unlocked
                            </Text>
                            <div style={styles.badgesGrid}>
                                {unlockedBadges.map((badge) => (
                                    <BadgeCard key={badge.id} badge={badge} />
                                ))}
                            </div>
                        </>
                    )}

                    {/* Locked Badges */}
                    {lockedBadges.length > 0 && (
                        <>
                            <Text variant="caption" color="textMuted" style={{ marginTop: 16, marginBottom: 8 }}>
                                In Progress
                            </Text>
                            <div style={styles.badgesGrid}>
                                {lockedBadges.map((badge) => (
                                    <BadgeCard key={badge.id} badge={badge} />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Detailed Stats */}
                <div style={styles.section}>
                    <Text variant="body" weight="bold" style={{ marginBottom: 12 }}>
                        📈 Detailed Stats
                    </Text>
                    <Card style={styles.detailCard}>
                        <StatRow icon={Lightning} label="Total XP" value={user.totalXP.toLocaleString()} color="#EAB308" />
                        <StatRow icon={Crown} label="Longest Streak" value={`${user.longestStreak} days`} color="#F59E0B" />
                        <StatRow icon={Clock} label="Time Spent" value={`${Math.floor(user.totalTimeSpent / 60)}h ${user.totalTimeSpent % 60}m`} color="#6B7280" />
                        <StatRow icon={Star} label="Perfect Lessons" value={user.perfectLessons} color="#FBBF24" />
                        <StatRow icon={Repeat} label="Practice Sessions" value={user.practiceSessionsCompleted} color="#8B5CF6" />
                        <StatRow icon={Sparkle} label="Quests Done" value={user.questsCompleted} color="#F472B6" />
                        <StatRow icon={DiamondsFour} label="Gems Earned" value={user.gems} color="#06B6D4" />
                        <StatRow
                            icon={CalendarBlank}
                            label="Days Active"
                            value={Math.floor((Date.now() - new Date(user.joinedDate)) / 86400000)}
                            color="#64748B"
                            isLast
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

// Highlight Stat Component - Big Numbers
function HighlightStat({ stat }) {
    return (
        <div style={{
            ...styles.highlightCard,
            background: stat.bgColor,
        }}>
            <div style={styles.highlightIcon}>
                {React.createElement(stat.icon, { size: 24, color: stat.color, weight: 'fill' })}
            </div>
            <div style={styles.highlightContent}>
                <Text variant="heading" weight="bold" style={{ fontSize: 24, color: stat.color }}>
                    {stat.value}
                </Text>
                <Text variant="caption" color="textMuted" style={{ fontSize: 11, marginTop: 2 }}>
                    {stat.label}
                </Text>
            </div>
        </div>
    )
}

// Badge Card Component
function BadgeCard({ badge }) {
    const progressPercent = (badge.progress / badge.goal) * 100

    return (
        <div style={{
            ...styles.badgeCard,
            opacity: badge.unlocked ? 1 : 0.6,
            border: badge.unlocked ? `2px solid ${badge.color}` : `1px solid ${theme.colors.border}`,
        }}>
            {/* Badge Icon */}
            <div style={{
                ...styles.badgeIcon,
                background: badge.unlocked ? badge.color : '#E5E7EB',
            }}>
                {badge.unlocked ? (
                    React.createElement(badge.icon, { size: 24, color: '#FFFFFF', weight: 'fill' })
                ) : (
                    <Lock size={24} color="#9CA3AF" weight="fill" />
                )}
            </div>

            {/* Badge Info */}
            <Text variant="caption" weight="bold" style={{ marginTop: 6, textAlign: 'center', fontSize: 11 }}>
                {badge.name}
            </Text>
            <Text variant="small" color="textMuted" style={{ textAlign: 'center', marginTop: 2, fontSize: 9 }}>
                {badge.description}
            </Text>

            {/* Progress Bar for locked badges */}
            {!badge.unlocked && (
                <div style={styles.badgeProgress}>
                    <div style={styles.badgeProgressBar}>
                        <div style={{
                            ...styles.badgeProgressFill,
                            width: `${progressPercent}%`,
                            background: badge.color,
                        }} />
                    </div>
                    <Text variant="caption" color="textMuted">
                        {badge.progress}/{badge.goal}
                    </Text>
                </div>
            )}
        </div>
    )
}

// Stat Row Component
function StatRow({ icon, label, value, color, isLast }) {
    return (
        <div style={{
            ...styles.statRow,
            borderBottom: isLast ? 'none' : `1px solid ${theme.colors.border}`,
        }}>
            {React.createElement(icon, { size: 20, color: color, weight: 'fill' })}
            <Text variant="body" style={{ flex: 1 }}>
                {label}
            </Text>
            <Text variant="body" weight="bold" style={{ color: color }}>
                {value}
            </Text>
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
        fontFamily: theme.typography.fontFamily,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    profileCard: {
        padding: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    avatarLarge: {
        width: 80,
        height: 80,
        borderRadius: 999,
        background: theme.colors.backgroundLight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `3px solid ${theme.colors.primary}`,
        flexShrink: 0,
    },
    section: {
        marginBottom: 20,
    },
    sectionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    // Visual Stats
    visualStatsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
    },
    highlightCard: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        borderRadius: 12,
        border: '1px solid rgba(0, 0, 0, 0.05)',
    },
    highlightIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        background: 'rgba(255, 255, 255, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    highlightContent: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
    },

    // Badges
    badgesGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 10,
    },
    badgeCard: {
        padding: 12,
        background: theme.colors.white,
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    badgeIcon: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeProgress: {
        width: '100%',
        marginTop: 8,
    },
    badgeProgressBar: {
        height: 4,
        background: '#E5E7EB',
        borderRadius: 999,
        overflow: 'hidden',
        marginBottom: 4,
    },
    badgeProgressFill: {
        height: '100%',
        borderRadius: 999,
        transition: 'width 0.3s ease',
    },

    // Detail Stats
    detailCard: {
        padding: 0,
    },
    statRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 16,
    },
}
