import React, { useState } from 'react'
import { DiamondsFour, GraduationCap, Coffee, ForkKnife, House, Airplane, ShoppingCart, FirstAid, LockSimple, CheckCircle, Star } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import Hearts from '../components/Hearts'
import XPBar from '../components/XPBar'
import StreakCalendar from '../components/StreakCalendar'
import { units } from '../data/learningData'

const UNIT_ICON_MAP = {
    '👋': GraduationCap,
    '☕': Coffee,
    '🍞': ForkKnife,
    '🏠': House,
    '✈️': Airplane,
    '🛒': ShoppingCart,
    '🏥': FirstAid,
}

const UNIT_ICON_COLORS = {
    '👋': '#FFFFFF',
    '☕': '#FFFFFF',
    '🍞': '#FFFFFF',
    '🏠': '#FFFFFF',
    '✈️': '#FFFFFF',
    '🛒': '#FFFFFF',
    '🏥': '#FFFFFF',
}

export default function LessonPathScreen({ user, onSelectLesson, onNavigate }) {
    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <Text variant="title" weight="bold">Learning Path</Text>
                <div style={styles.headerRight}>
                    <div style={styles.gems} onClick={() => onNavigate('shop')}>
                        <DiamondsFour size={18} color={theme.colors.primary} weight="fill" />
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

            {/* Streak Calendar */}
            <StreakCalendar streak={user.streak || 8} />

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
                <div style={styles.unitIcon}>
                    {UNIT_ICON_MAP[unit.icon] ? (
                        React.createElement(UNIT_ICON_MAP[unit.icon], {
                            size: 32,
                            color: UNIT_ICON_COLORS[unit.icon] || '#FFFFFF',
                            weight: 'fill'
                        })
                    ) : unit.icon}
                </div>
                <div style={styles.unitInfo}>
                    <Text variant="body" weight="bold" color="white">
                        {unit.name}: {unit.title}
                    </Text>
                    <Text variant="caption" color="white" style={{ opacity: 0.9 }}>
                        {unit.description}
                    </Text>
                </div>
                {isLocked && (
                    <div style={styles.lockIcon}>
                        <LockSimple size={20} color="#FFFFFF" weight="fill" />
                    </div>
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
            {/* Dotted Path Line */}
            {position > 0 && (
                <div style={{
                    ...styles.pathLine,
                    [alignment === 'flex-start' ? 'left' : 'right']: '10%',
                }} />
            )}

            <div
                onClick={onSelect}
                style={{
                    ...styles.lessonNode,
                    background: isCompleted
                        ? '#10B981'
                        : isLocked
                            ? '#F3F4F6'
                            : '#FBBF24',
                    opacity: isLocked ? 0.7 : 1,
                    cursor: isLocked ? 'not-allowed' : 'pointer',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.2s ease',
                }}
            >
                <div style={styles.lessonIconContainer}>
                    {isCompleted ? (
                        <div style={styles.completedBadge}>
                            <CheckCircle size={32} color="#FFFFFF" weight="fill" />
                            <Star size={16} color="#FCD34D" weight="fill" style={styles.starBadge} />
                        </div>
                    ) : isLocked ? (
                        <LockSimple size={28} color="#9CA3AF" weight="fill" />
                    ) : (
                        <GraduationCap size={32} color="#FFFFFF" weight="fill" />
                    )}
                </div>
                <div style={styles.lessonInfo}>
                    <Text
                        variant="caption"
                        weight="bold"
                        style={{ color: isCompleted || !isLocked ? '#FFFFFF' : '#6B7280' }}
                    >
                        {lesson.title}
                    </Text>
                    <Text
                        variant="small"
                        style={{
                            color: isCompleted || !isLocked ? '#FFFFFF' : '#9CA3AF',
                            opacity: 0.9
                        }}
                    >
                        {lesson.words} words · {lesson.xp} XP
                    </Text>
                </div>
            </div>

            {/* Review Badge */}
            {lesson.isReview && (
                <div style={styles.reviewBadge}>
                    <Text variant="small" weight="bold" style={{ color: '#FFFFFF' }}>
                        REVIEW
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
    headerRight: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
    },
    gems: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '8px 14px',
        background: '#EEF2FF',
        borderRadius: 999,
        cursor: 'pointer',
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
        position: 'relative',
    },
    unitSection: {
        marginBottom: 32,
        position: 'relative',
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
        gap: 20,
        paddingLeft: 16,
        position: 'relative',
    },
    lessonNodeContainer: {
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        marginBottom: 8,
    },
    pathLine: {
        position: 'absolute',
        top: -20,
        width: 3,
        height: 32,
        background: 'repeating-linear-gradient(to bottom, #D1D5DB 0px, #D1D5DB 8px, transparent 8px, transparent 14px)',
        zIndex: 0,
    },
    lessonNode: {
        padding: 16,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '85%',
        maxWidth: 280,
        borderRadius: 16,
        position: 'relative',
        zIndex: 1,
    },
    lessonIconContainer: {
        position: 'relative',
    },
    completedBadge: {
        position: 'relative',
    },
    starBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        background: '#FFFFFF',
        borderRadius: '50%',
        padding: 2,
    },
    lessonInfo: {
        flex: 1,
    },
    reviewBadge: {
        marginTop: 8,
        padding: '6px 12px',
        background: '#EC4899',
        borderRadius: 999,
        alignSelf: 'flex-start',
    }
}
