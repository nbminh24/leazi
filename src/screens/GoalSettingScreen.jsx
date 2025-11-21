import React, { useState } from 'react'
import { Coffee, BookOpen, Flame, Lightning } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import Button from '../components/Button'
import IconBadge from '../components/IconBadge'

const GOAL_OPTIONS = [
    { value: 20, label: 'Casual', desc: '3-5 min/day', icon: Coffee, bgColor: '#FFF4E6', iconColor: '#D97706' },
    { value: 50, label: 'Regular', desc: '5-10 min/day', icon: BookOpen, bgColor: '#E8F0FF', iconColor: '#4B7BFF' },
    { value: 100, label: 'Serious', desc: '10-15 min/day', icon: Flame, bgColor: '#FFE8F0', iconColor: '#FF5C8D' },
    { value: 150, label: 'Intense', desc: '15-20 min/day', icon: Lightning, bgColor: '#FFF8E1', iconColor: '#FFC100' },
]

export default function GoalSettingScreen({ onSetGoal, onSkip }) {
    const [selectedGoal, setSelectedGoal] = useState(50)

    return (
        <div style={styles.container}>
            {/* Mascot */}
            <div style={styles.mascotSection}>
                <img
                    src="/mascot/a bear reading a book.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
            </div>

            {/* Title */}
            <div style={styles.header}>
                <Text variant="heading" weight="bold" align="center">
                    Set Your Daily Goal
                </Text>
                <Text variant="body" color="textMuted" align="center" style={{ marginTop: 8 }}>
                    How much time can you commit each day?
                </Text>
            </div>

            {/* Goal Options */}
            <div style={styles.options}>
                {GOAL_OPTIONS.map((option) => (
                    <Card
                        key={option.value}
                        onClick={() => setSelectedGoal(option.value)}
                        style={{
                            ...styles.optionCard,
                            border: selectedGoal === option.value
                                ? `3px solid ${theme.colors.primary}`
                                : `2px solid ${theme.colors.border}`,
                            background: selectedGoal === option.value
                                ? theme.colors.primaryPale
                                : theme.colors.white,
                        }}
                    >
                        <IconBadge
                            icon={option.icon}
                            bgColor={option.bgColor}
                            iconColor={option.iconColor}
                            size={48}
                            iconSize={28}
                        />
                        <div style={styles.optionInfo}>
                            <Text variant="body" weight="bold">{option.label}</Text>
                            <Text variant="caption" color="textMuted">{option.desc}</Text>
                        </div>
                        <Text variant="lg" weight="bold" color="primary">
                            {option.value} XP
                        </Text>
                    </Card>
                ))}
            </div>

            {/* Actions */}
            <div style={styles.actions}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={() => onSetGoal(selectedGoal)}
                >
                    Continue
                </Button>
                <button onClick={onSkip} style={styles.skipButton}>
                    <Text variant="caption" color="textMuted">Skip for now</Text>
                </button>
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
        paddingTop: 40,
    },
    mascotSection: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 20,
    },
    mascot: {
        width: 100,
        height: 100,
        objectFit: 'contain',
    },
    header: {
        marginBottom: 24,
    },
    options: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflowY: 'auto',
    },
    optionCard: {
        padding: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    optionIcon: {
        fontSize: 32,
    },
    optionInfo: {
        flex: 1,
    },
    actions: {
        paddingTop: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    skipButton: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 12,
    }
}
