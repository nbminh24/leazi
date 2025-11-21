import React from 'react'
import theme from '../theme'
import Text from './Text'

export default function XPBar({ currentXP, xpToNext, level, style = {} }) {
    const progress = (currentXP / xpToNext) * 100

    return (
        <div style={{ ...styles.container, ...style }}>
            <div style={styles.levelBadge}>
                <Text variant="small" weight="bold" color="white">
                    LV {level}
                </Text>
            </div>

            <div style={styles.barContainer}>
                <div style={styles.barBackground}>
                    <div style={{
                        ...styles.barFill,
                        width: `${Math.min(progress, 100)}%`
                    }} />
                </div>

                <Text variant="small" color="textMuted" style={{ marginTop: 4 }}>
                    {currentXP}/{xpToNext} XP
                </Text>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    levelBadge: {
        width: 48,
        height: 48,
        background: theme.colors.yellow,
        borderRadius: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `3px solid ${theme.colors.white}`,
    },
    barContainer: {
        flex: 1,
    },
    barBackground: {
        height: 12,
        background: theme.colors.primaryPale,
        borderRadius: 999,
        overflow: 'hidden',
        border: `1px solid ${theme.colors.border}`,
    },
    barFill: {
        height: '100%',
        background: theme.colors.primary,
        borderRadius: 999,
        transition: 'width 0.5s ease',
    }
}
