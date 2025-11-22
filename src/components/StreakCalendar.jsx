import React from 'react'
import { CheckCircle, Fire } from 'phosphor-react'
import theme from '../theme'
import Text from './Text'

export default function StreakCalendar({ streak = 8, recentDays = [] }) {
    // Generate last 7 days
    const today = new Date()
    const days = []

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)

        const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()]
        const isToday = i === 0
        const isCompleted = i < streak || (recentDays.length > 0 && recentDays.includes(i))

        days.push({
            dayName: dayName.substring(0, 1), // M, T, W, T, F, S, S
            date: date.getDate(),
            isToday,
            isCompleted
        })
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.streakBadge}>
                    <Fire size={18} color="#EF4444" weight="fill" />
                    <Text variant="caption" weight="bold" style={{ color: '#EF4444' }}>
                        {streak} Day Streak
                    </Text>
                </div>
                <Text variant="caption" color="textMuted">
                    Keep it up! 💪
                </Text>
            </div>

            <div style={styles.daysRow}>
                {days.map((day, index) => (
                    <div
                        key={index}
                        style={{
                            ...styles.dayCard,
                            ...(day.isToday ? styles.dayCardToday : {}),
                            ...(day.isCompleted ? styles.dayCardCompleted : styles.dayCardIncomplete),
                        }}
                    >
                        <Text
                            variant="small"
                            weight="bold"
                            style={{
                                color: day.isCompleted ? '#FFFFFF' : '#9CA3AF',
                                fontSize: 10
                            }}
                        >
                            {day.dayName}
                        </Text>

                        {day.isCompleted ? (
                            <CheckCircle size={20} color="#FFFFFF" weight="fill" style={{ marginTop: 4 }} />
                        ) : (
                            <div style={styles.emptyCircle} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

const styles = {
    container: {
        padding: '16px 20px',
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    streakBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        background: '#FEE2E2',
        borderRadius: 999,
    },
    daysRow: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 6,
    },
    dayCard: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '10px 6px',
        borderRadius: 10,
        transition: 'all 0.2s ease',
    },
    dayCardCompleted: {
        background: '#10B981',
    },
    dayCardIncomplete: {
        background: '#F3F4F6',
    },
    dayCardToday: {
        border: '2px solid #3B82F6',
    },
    emptyCircle: {
        width: 20,
        height: 20,
        borderRadius: '50%',
        border: '2px solid #D1D5DB',
        marginTop: 4,
    }
}
