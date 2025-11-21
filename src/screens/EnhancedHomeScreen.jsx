import React from 'react'
import { DiamondsFour, Flame, Trophy, CheckCircle, Sparkle, BookOpen, Repeat, ChatCircle, ShoppingBag } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Card from '../components/Card'
import Hearts from '../components/Hearts'
import XPBar from '../components/XPBar'
import SpeechBubble from '../components/SpeechBubble'
import IconBadge from '../components/IconBadge'

export default function EnhancedHomeScreen({ user, onStartLesson, onNavigate }) {
    // Get companion message based on context
    const getCompanionMessage = () => {
        if (user.hearts < 2) {
            return "Oh no! You're running low on hearts! 💔"
        }
        if (user.dailyProgress >= user.dailyGoal) {
            return "Amazing! You've hit your daily goal! 🎉"
        }
        if (user.streak >= 7) {
            return `Wow! ${user.streak} day streak! Keep it up! 🔥`
        }
        return "Ready to learn something new today? 📚"
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <Text variant="title" weight="bold">Leazi</Text>
                <div style={styles.headerRight}>
                    <div style={styles.gems} onClick={() => onNavigate('shop')}>
                        <DiamondsFour size={18} color={theme.colors.primary} weight="fill" />
                        <Text variant="caption" weight="bold">{user.gems}</Text>
                    </div>
                    <Hearts current={user.hearts} max={user.maxHearts} />
                </div>
            </div>

            {/* XP Section */}
            <div style={styles.xpSection}>
                <XPBar
                    currentXP={user.xp}
                    xpToNext={user.xpToNextLevel}
                    level={user.level}
                />
            </div>

            {/* Quick Stats */}
            <div style={styles.quickStats}>
                <Card onClick={() => onNavigate('profile')} style={styles.statCard}>
                    <IconBadge icon={Flame} bgColor="#FFE8E8" iconColor="#FF5C5C" size={40} iconSize={24} />
                    <Text variant="lg" weight="bold">{user.streak}</Text>
                    <Text variant="caption" color="textMuted">Day Streak</Text>
                </Card>

                <Card onClick={() => onNavigate('leaderboard')} style={styles.statCard}>
                    <IconBadge icon={Trophy} bgColor="#FFF8E1" iconColor="#FFC100" size={40} iconSize={24} />
                    <Text variant="lg" weight="bold">#{user.leaguePosition}</Text>
                    <Text variant="caption" color="textMuted">{user.league.toUpperCase()} League</Text>
                </Card>

                <Card style={styles.statCard}>
                    <IconBadge icon={CheckCircle} bgColor="#E8F5E9" iconColor="#4CAF50" size={40} iconSize={24} />
                    <Text variant="lg" weight="bold">{user.dailyProgress}/{user.dailyGoal}</Text>
                    <Text variant="caption" color="textMuted">Daily Goal</Text>
                </Card>
            </div>

            {/* Leazi Companion with Speech Bubble */}
            <div style={styles.companionSection}>
                <div style={styles.speechBubbleContainer}>
                    <SpeechBubble message={getCompanionMessage()} position="bottom" />
                </div>
                <img
                    src="/mascot/a bear say hi.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
            </div>

            {/* Daily Quest */}
            {user.dailyQuest && !user.dailyQuest.completed && (
                <Card style={styles.questCard}>
                    <div style={styles.questHeader}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Sparkle size={20} color={theme.colors.primary} weight="fill" />
                            <Text variant="body" weight="semibold">Daily Quest</Text>
                        </div>
                        <div style={styles.questReward}>
                            <DiamondsFour size={16} color={theme.colors.yellow} weight="fill" />
                            <Text variant="small" weight="bold" color="yellow">
                                {user.dailyQuest.reward}
                            </Text>
                        </div>
                    </div>
                    <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                        {user.dailyQuest.description}
                    </Text>
                    <div style={styles.questProgress}>
                        <div style={styles.questProgressBar}>
                            <div style={{
                                ...styles.questProgressFill,
                                width: `${(user.dailyQuest.progress / user.dailyQuest.target) * 100}%`
                            }} />
                        </div>
                        <Text variant="small" color="textMuted">
                            {user.dailyQuest.progress}/{user.dailyQuest.target}
                        </Text>
                    </div>
                </Card>
            )}

            {/* Action Buttons */}
            <div style={styles.actions}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={() => onNavigate('path')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                        <BookOpen size={20} weight="bold" />
                        Continue Learning
                    </div>
                </Button>

                <div style={styles.secondaryActions}>
                    <Button
                        variant="secondary"
                        size="medium"
                        onClick={() => onNavigate('practice')}
                        style={{ flex: 1 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                            <Repeat size={18} weight="bold" />
                            Practice
                        </div>
                    </Button>

                    <Button
                        variant="secondary"
                        size="medium"
                        onClick={() => onNavigate('chat')}
                        style={{ flex: 1 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                            <ChatCircle size={18} weight="bold" />
                            Chat
                        </div>
                    </Button>
                </div>

                <div style={styles.secondaryActions}>
                    <Button
                        variant="secondary"
                        size="medium"
                        onClick={() => onNavigate('shop')}
                        style={{ flex: 1 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                            <ShoppingBag size={18} weight="bold" />
                            Shop
                        </div>
                    </Button>

                    <Button
                        variant="secondary"
                        size="medium"
                        onClick={() => onNavigate('leaderboard')}
                        style={{ flex: 1 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                            <Trophy size={18} weight="bold" />
                            League
                        </div>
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
    headerRight: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
    },
    gems: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        background: theme.colors.primaryPale,
        borderRadius: 999,
        cursor: 'pointer',
    },
    xpSection: {
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    quickStats: {
        display: 'flex',
        gap: 12,
        padding: 20,
    },
    statCard: {
        flex: 1,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
    },
    companionSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 24,
        position: 'relative',
    },
    speechBubbleContainer: {
        marginBottom: 8,
    },
    mascot: {
        width: 120,
        height: 120,
        objectFit: 'contain',
    },
    questCard: {
        margin: '0 20px 20px 20px',
        padding: 16,
        background: theme.colors.primaryPale,
        border: `2px solid ${theme.colors.primary}`,
    },
    questHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    questReward: {
        padding: '4px 12px',
        background: theme.colors.yellowPale,
        borderRadius: 999,
    },
    questProgress: {
        marginTop: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    questProgressBar: {
        flex: 1,
        height: 8,
        background: theme.colors.white,
        borderRadius: 999,
        overflow: 'hidden',
    },
    questProgressFill: {
        height: '100%',
        background: theme.colors.primary,
        borderRadius: 999,
        transition: 'width 0.3s ease',
    },
    actions: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 20,
        gap: 12,
    },
    secondaryActions: {
        display: 'flex',
        gap: 12,
    }
}
