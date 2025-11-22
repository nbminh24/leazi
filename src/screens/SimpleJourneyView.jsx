import React from 'react'
import { CheckCircle, LockSimple, PlayCircle, X } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import { units } from '../data/learningData'

export default function SimpleJourneyView({ user, onClose }) {
    // Determine unit status
    const getUnitStatus = (unit) => {
        const allCompleted = unit.lessons.every(l => user.completedLessons.includes(l.id))
        const someCompleted = unit.lessons.some(l => user.completedLessons.includes(l.id))
        const isUnlocked = user.unlockedUnits.includes(unit.id)

        if (allCompleted || unit.completedDate) return 'completed'
        if (isUnlocked || someCompleted) return 'current'
        return 'locked'
    }

    // Calculate completion percentage
    const completedCount = units.filter(u => getUnitStatus(u) === 'completed').length
    const progressPercent = Math.round((completedCount / units.length) * 100)

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div style={styles.header}>
                    <Text variant="title" weight="bold">Your Journey</Text>
                    <button onClick={onClose} style={styles.closeButton}>
                        <X size={24} color={theme.colors.textSecondary} weight="bold" />
                    </button>
                </div>

                {/* Progress Summary */}
                <div style={styles.progressSection}>
                    <div style={styles.progressInfo}>
                        <Text variant="body" weight="bold">
                            {completedCount} of {units.length} units completed
                        </Text>
                        <Text variant="small" color="textMuted" style={{ marginTop: 4 }}>
                            You're {progressPercent}% through your journey! 🎉
                        </Text>
                    </div>
                    <div style={styles.progressBar}>
                        <div style={{
                            ...styles.progressFill,
                            width: `${progressPercent}%`
                        }} />
                    </div>
                </div>

                {/* Units List */}
                <div style={styles.unitsList}>
                    {units.map((unit, index) => {
                        const status = getUnitStatus(unit)
                        const completedLessons = unit.lessons.filter(l =>
                            user.completedLessons.includes(l.id)
                        ).length

                        return (
                            <div
                                key={unit.id}
                                style={{
                                    ...styles.unitCard,
                                    opacity: status === 'locked' ? 0.5 : 1,
                                }}
                            >
                                {/* Unit Icon */}
                                <div style={{
                                    ...styles.unitIcon,
                                    background: status === 'completed'
                                        ? unit.color
                                        : status === 'current'
                                            ? unit.color
                                            : '#E5E7EB'
                                }}>
                                    <Text style={{ fontSize: 28 }}>{unit.icon}</Text>

                                    {/* Status Badge */}
                                    {status === 'completed' && (
                                        <div style={styles.statusBadge}>
                                            <CheckCircle size={20} color="#10B981" weight="fill" />
                                        </div>
                                    )}
                                    {status === 'current' && (
                                        <div style={styles.statusBadge}>
                                            <PlayCircle size={20} color="#3B82F6" weight="fill" />
                                        </div>
                                    )}
                                    {status === 'locked' && (
                                        <div style={styles.statusBadge}>
                                            <LockSimple size={18} color="#9CA3AF" weight="fill" />
                                        </div>
                                    )}
                                </div>

                                {/* Unit Info */}
                                <div style={styles.unitInfo}>
                                    <div style={styles.unitHeader}>
                                        <Text variant="body" weight="bold" style={{
                                            color: status === 'locked' ? theme.colors.textMuted : theme.colors.text
                                        }}>
                                            {unit.name}: {unit.title}
                                        </Text>
                                    </div>

                                    <Text variant="small" color="textMuted">
                                        {unit.lessons.length} lessons
                                    </Text>

                                    {/* Progress for current unit */}
                                    {status === 'current' && completedLessons > 0 && (
                                        <div style={styles.miniProgress}>
                                            <div style={styles.miniProgressBar}>
                                                <div style={{
                                                    ...styles.miniProgressFill,
                                                    width: `${(completedLessons / unit.lessons.length) * 100}%`
                                                }} />
                                            </div>
                                            <Text variant="caption" color="textMuted">
                                                {completedLessons}/{unit.lessons.length}
                                            </Text>
                                        </div>
                                    )}

                                    {/* Completion date */}
                                    {unit.completedDate && (
                                        <Text variant="caption" style={{ color: unit.color, fontWeight: 600, marginTop: 4 }}>
                                            Completed {unit.completedDate}
                                        </Text>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Footer */}
                <div style={styles.footer}>
                    <button onClick={onClose} style={styles.gotItButton}>
                        <Text variant="body" weight="bold" style={{ color: theme.colors.primary }}>
                            Got it!
                        </Text>
                    </button>
                </div>
            </div>
        </div>
    )
}

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 1000,
        animation: 'fadeIn 0.2s ease',
    },
    modal: {
        width: '100%',
        maxWidth: 500,
        maxHeight: '85vh',
        background: '#FAFBFC',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideUp 0.3s ease',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 20px 16px',
        background: theme.colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    closeButton: {
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    progressSection: {
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    progressInfo: {
        marginBottom: 12,
    },
    progressBar: {
        height: 8,
        background: '#E5E7EB',
        borderRadius: 999,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        background: 'linear-gradient(90deg, #3B82F6, #10B981)',
        borderRadius: 999,
        transition: 'width 0.5s ease',
    },
    unitsList: {
        flex: 1,
        overflowY: 'auto',
        padding: '12px 20px 20px',
    },
    unitCard: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        background: theme.colors.white,
        borderRadius: 12,
        border: `1px solid ${theme.colors.border}`,
        marginBottom: 12,
    },
    unitIcon: {
        width: 56,
        height: 56,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
    },
    statusBadge: {
        position: 'absolute',
        top: -6,
        right: -6,
        background: theme.colors.white,
        borderRadius: '50%',
        padding: 2,
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    unitInfo: {
        flex: 1,
        minWidth: 0,
    },
    unitHeader: {
        marginBottom: 4,
    },
    miniProgress: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    miniProgressBar: {
        flex: 1,
        height: 4,
        background: '#E5E7EB',
        borderRadius: 999,
        overflow: 'hidden',
    },
    miniProgressFill: {
        height: '100%',
        background: '#3B82F6',
        borderRadius: 999,
    },
    footer: {
        padding: 16,
        background: theme.colors.white,
        borderTop: `1px solid ${theme.colors.border}`,
    },
    gotItButton: {
        width: '100%',
        padding: '16px 24px',
        background: '#EEF2FF',
        border: 'none',
        borderRadius: 12,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
}
