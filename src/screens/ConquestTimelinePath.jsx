import React from 'react'
import { CheckCircle, LockSimple, Star, ArrowRight } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Hearts from '../components/Hearts'
import { units } from '../data/learningData'

export default function ConquestTimelinePath({ user, onSelectLesson, onNavigate }) {
    // Determine unit states
    const getUnitStatus = (unit) => {
        const allLessonsCompleted = unit.lessons.every(l => user.completedLessons.includes(l.id))
        const someLessonsCompleted = unit.lessons.some(l => user.completedLessons.includes(l.id))
        const isUnlocked = user.unlockedUnits.includes(unit.id)

        if (allLessonsCompleted || unit.completedDate) return 'completed'
        if (isUnlocked || someLessonsCompleted) return 'current'
        return 'future'
    }

    const completedUnits = units.filter(u => getUnitStatus(u) === 'completed').reverse()
    const currentUnit = units.find(u => getUnitStatus(u) === 'current')
    const futureUnits = units.filter(u => getUnitStatus(u) === 'future')

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <Text variant="title" weight="bold">Learning Path</Text>
                <Hearts current={user.hearts} max={user.maxHearts} />
            </div>

            {/* Timeline Content - Bottom to Top */}
            <div style={styles.timeline}>
                {/* Future Units - Faded dots at top */}
                {futureUnits.length > 0 && (
                    <div style={styles.futureSection}>
                        {futureUnits.slice(0, 4).map((unit, index) => (
                            <div key={unit.id} style={styles.futureDot} />
                        ))}
                        <Text variant="small" color="textMuted" style={{ textAlign: 'center', marginTop: 8 }}>
                            {futureUnits.length} more units ahead...
                        </Text>
                    </div>
                )}

                {/* Current Unit - Expanded with beans */}
                {currentUnit && (
                    <CurrentUnitSection
                        unit={currentUnit}
                        completedLessons={user.completedLessons}
                        onSelectLesson={onSelectLesson}
                    />
                )}

                {/* Completed Units - Milestone badges */}
                {completedUnits.map((unit, index) => (
                    <CompletedMilestone key={unit.id} unit={unit} />
                ))}

                {/* Start point */}
                <div style={styles.startPoint}>
                    <div style={styles.startDot} />
                    <Text variant="small" color="textMuted" style={{ marginTop: 8 }}>
                        Journey Started
                    </Text>
                </div>
            </div>
        </div>
    )
}

// Current Unit with DailyBean style lessons
function CurrentUnitSection({ unit, completedLessons, onSelectLesson }) {
    return (
        <div style={styles.currentSection}>
            {/* Timeline connector */}
            <div style={styles.timelineLine} />

            {/* Unit Badge */}
            <div style={styles.currentBadge}>
                <div style={styles.currentBadgeInner}>
                    <Text style={{ fontSize: 32 }}>{unit.icon}</Text>
                </div>
                <div style={styles.pulseRing} />
            </div>

            {/* Unit Info */}
            <div style={styles.currentInfo}>
                <Text variant="caption" color="textMuted" weight="bold" style={{ textTransform: 'uppercase' }}>
                    {unit.name}
                </Text>
                <Text variant="body" weight="bold" style={{ marginTop: 4 }}>
                    {unit.title}
                </Text>
            </div>

            {/* Lessons as Beans with connecting lines */}
            <div style={styles.beansContainer}>
                {unit.lessons.map((lesson, index) => {
                    const isCompleted = completedLessons.includes(lesson.id)
                    const isNext = !isCompleted && (index === 0 || completedLessons.includes(unit.lessons[index - 1]?.id))
                    const isLocked = !isNext && !isCompleted

                    return (
                        <div key={lesson.id} style={styles.beanWrapper}>
                            {/* Connecting line */}
                            {index > 0 && (
                                <div style={{
                                    ...styles.beanLine,
                                    background: completedLessons.includes(unit.lessons[index - 1].id) ? '#10B981' : '#E5E7EB'
                                }} />
                            )}

                            {/* Bean */}
                            <div
                                onClick={() => !isLocked && onSelectLesson(lesson.id)}
                                style={{
                                    ...styles.bean,
                                    background: isCompleted ? '#10B981' : isNext ? '#FFFFFF' : '#F3F4F6',
                                    border: isNext ? '3px solid #3B82F6' : 'none',
                                    cursor: isLocked ? 'not-allowed' : 'pointer',
                                    opacity: isLocked ? 0.5 : 1,
                                }}
                            >
                                {isCompleted ? (
                                    <CheckCircle size={20} color="#FFFFFF" weight="fill" />
                                ) : isNext ? (
                                    <ArrowRight size={20} color="#3B82F6" weight="bold" />
                                ) : (
                                    <LockSimple size={18} color="#9CA3AF" weight="fill" />
                                )}
                            </div>

                            {/* Lesson label */}
                            <Text variant="caption" color={isNext ? 'primary' : 'textMuted'} style={{ marginTop: 6, textAlign: 'center', maxWidth: 80 }}>
                                {lesson.title}
                            </Text>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

// Completed Unit Milestone
function CompletedMilestone({ unit }) {
    return (
        <div style={styles.milestoneSection}>
            {/* Timeline connector */}
            <div style={styles.timelineLine} />

            {/* Milestone Badge */}
            <div style={{
                ...styles.milestoneBadge,
                background: unit.color,
            }}>
                <CheckCircle size={32} color="#FFFFFF" weight="fill" style={styles.checkIcon} />
                <Text style={{ fontSize: 36, marginTop: 8 }}>{unit.icon}</Text>
                <Text variant="caption" weight="bold" style={{ color: '#FFFFFF', marginTop: 8, textAlign: 'center' }}>
                    {unit.name}
                </Text>
                <Text variant="small" weight="bold" style={{ color: '#FFFFFF', opacity: 0.9, marginTop: 4 }}>
                    {unit.title}
                </Text>

                {/* Completion date */}
                {unit.completedDate && (
                    <div style={styles.dateBadge}>
                        <Text variant="caption" weight="bold" style={{ color: unit.color }}>
                            {unit.completedDate}
                        </Text>
                    </div>
                )}
            </div>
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
    timeline: {
        flex: 1,
        overflowY: 'auto',
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column-reverse', // Bottom to top
        alignItems: 'center',
        position: 'relative',
    },
    timelineLine: {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 2,
        height: '100%',
        background: '#E5E7EB',
        zIndex: 0,
    },

    // Future section
    futureSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        padding: '20px 0',
        opacity: 0.4,
    },
    futureDot: {
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: '#D1D5DB',
    },

    // Current Unit
    currentSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 0',
        position: 'relative',
        zIndex: 1,
    },
    currentBadge: {
        position: 'relative',
        marginBottom: 16,
    },
    currentBadgeInner: {
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: '#FBBF24',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '4px solid #FFFFFF',
        boxShadow: '0 4px 12px rgba(251, 191, 36, 0.4)',
        position: 'relative',
        zIndex: 2,
    },
    pulseRing: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 100,
        height: 100,
        borderRadius: '50%',
        border: '2px solid #FBBF24',
        animation: 'pulse-ring 2s ease-out infinite',
    },
    currentInfo: {
        textAlign: 'center',
        marginBottom: 24,
    },
    beansContainer: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16,
        padding: '20px 16px',
        background: theme.colors.white,
        borderRadius: 16,
        border: `2px solid #E5E7EB`,
    },
    beanWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
    },
    bean: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.2s ease',
    },
    beanLine: {
        position: 'absolute',
        top: -16,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 3,
        height: 16,
        zIndex: -1,
    },

    // Completed Milestone
    milestoneSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '32px 0',
        position: 'relative',
        zIndex: 1,
    },
    milestoneBadge: {
        width: 120,
        height: 120,
        borderRadius: '50%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        border: '4px solid #FFFFFF',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
        position: 'relative',
    },
    checkIcon: {
        position: 'absolute',
        top: 4,
        right: 4,
        background: '#10B981',
        borderRadius: '50%',
        padding: 2,
    },
    dateBadge: {
        position: 'absolute',
        bottom: -12,
        padding: '4px 12px',
        background: '#FFFFFF',
        borderRadius: 999,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    },

    // Start point
    startPoint: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        marginTop: 20,
    },
    startDot: {
        width: 20,
        height: 20,
        borderRadius: '50%',
        background: '#3B82F6',
        border: '3px solid #FFFFFF',
        boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
    },
}
