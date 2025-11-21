import React, { useState } from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import Hearts from '../components/Hearts'
import XPBar from '../components/XPBar'
import { units } from '../data/learningData'

export default function LessonPathScreen({ user, onSelectLesson, onNavigate }) {
    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <Text variant="title" weight="bold">Learning Path</Text>
                <div style={styles.headerRight}>
                    <div style={styles.gems} onClick={() => onNavigate('shop')}>
                        <span style={styles.gemIcon}>💎</span>
                        <Text variant="caption" weight="bold">{user.gems}</Text>
                    </div>
                    <Hearts current={user.hearts} max={user.maxHearts} />
                </div>
            </div>

            {/* XP Progress */}
            <div style={styles.xpSection}>
                <XPBar
                    currentXP={user.xp}
                    xpToNext={user.xpToNextLevel}
                    level={user.level}
                />
            </div>

            {/* Units List */}
            <div style={styles.content}>
                {units.map((unit, index) => (
                    <UnitSection
                        key={unit.id}
                        unit={unit}
                        isLocked={!user.unlockedUnits.includes(unit.id)}
                        completedLessons={user.completedLessons}
                        onSelectLesson={onSelectLesson}
                    />
                ))}
            </div>
        </div>
    )
}

function UnitSection({ unit, isLocked, completedLessons, onSelectLesson }) {
    const [expanded, setExpanded] = useState(!isLocked)

    return (
        <div style={styles.unitSection}>
            {/* Unit Header */}
            <Card
                onClick={() => !isLocked && setExpanded(!expanded)}
                style={{
                    ...styles.unitHeader,
                    background: isLocked ? theme.colors.backgroundDark : unit.color,
                    opacity: isLocked ? 0.5 : 1,
                }}
            >
                <div style={styles.unitIcon}>{unit.icon}</div>
                <div style={styles.unitInfo}>
                    <Text variant="body" weight="bold" color="white">
                        {unit.name}: {unit.title}
                    </Text>
                    <Text variant="caption" color="white" style={{ opacity: 0.9 }}>
                        {unit.description}
                    </Text>
                </div>
                {isLocked && (
                    <div style={styles.lockIcon}>🔒</div>
                )}
            </Card>

            {/* Lessons List */}
            {expanded && !isLocked && (
                <div style={styles.lessonsList}>
                    {unit.lessons.map((lesson, index) => {
                        const isCompleted = completedLessons.includes(lesson.id)
                        const canAccess = index === 0 || completedLessons.includes(unit.lessons[index - 1].id)

                        return (
                            <LessonNode
                                key={lesson.id}
                                lesson={lesson}
                                isCompleted={isCompleted}
                                isLocked={!canAccess}
                                onSelect={() => canAccess && onSelectLesson(lesson.id)}
                                position={index}
                            />
                        )
                    })}
                </div>
            )}
        </div>
    )
}

function LessonNode({ lesson, isCompleted, isLocked, onSelect, position }) {
    // Alternate left-right positioning like Duolingo
    const alignment = position % 2 === 0 ? 'flex-start' : 'flex-end'

    return (
        <div style={{ ...styles.lessonNodeContainer, alignItems: alignment }}>
            <Card
                onClick={onSelect}
                style={{
                    ...styles.lessonNode,
                    background: isCompleted
                        ? theme.colors.green
                        : isLocked
                            ? theme.colors.backgroundDark
                            : theme.colors.yellow,
                    opacity: isLocked ? 0.6 : 1,
                }}
            >
                <div style={styles.lessonIcon}>
                    {isCompleted ? '✅' : isLocked ? '🔒' : '📖'}
                </div>
                <div style={styles.lessonInfo}>
                    <Text
                        variant="caption"
                        weight="bold"
                        color={isCompleted || !isLocked ? 'white' : 'textMuted'}
                    >
                        {lesson.title}
                    </Text>
                    <Text
                        variant="small"
                        color={isCompleted || !isLocked ? 'white' : 'textMuted'}
                        style={{ opacity: 0.8 }}
                    >
                        {lesson.words} words · {lesson.xp} XP
                    </Text>
                </div>
            </Card>

            {/* Progress indicator */}
            {lesson.isReview && (
                <div style={styles.reviewBadge}>
                    <Text variant="small" weight="bold" color="white">
                        📝 REVIEW
                    </Text>
                </div>
            )}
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
        gap: 4,
        padding: '6px 12px',
        background: theme.colors.primaryPale,
        borderRadius: 999,
        cursor: 'pointer',
    },
    gemIcon: {
        fontSize: 16,
    },
    xpSection: {
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    unitSection: {
        marginBottom: 24,
    },
    unitHeader: {
        padding: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    unitIcon: {
        fontSize: 32,
    },
    unitInfo: {
        flex: 1,
    },
    lockIcon: {
        fontSize: 24,
    },
    lessonsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        paddingLeft: 20,
    },
    lessonNodeContainer: {
        display: 'flex',
        flexDirection: 'column',
    },
    lessonNode: {
        padding: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '80%',
        maxWidth: 280,
    },
    lessonIcon: {
        fontSize: 24,
    },
    lessonInfo: {
        flex: 1,
    },
    reviewBadge: {
        marginTop: 4,
        padding: '4px 12px',
        background: theme.colors.secondary,
        borderRadius: 12,
        alignSelf: 'flex-start',
    }
}
