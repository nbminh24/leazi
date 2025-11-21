import React from 'react'
import theme from '../theme'

export default function ProgressBar({
    progress = 0, // 0-100
    color = 'yellow',
    height = 14,
    style = {}
}) {
    const colors = {
        yellow: theme.colors.yellowLight,
        blue: theme.colors.blue,
        primary: theme.colors.primary,
    }

    return (
        <div style={{
            width: '100%',
            height,
            background: theme.colors.backgroundDark,
            borderRadius: height / 2,
            overflow: 'hidden',
            ...style
        }}>
            <div style={{
                width: `${Math.min(progress, 100)}%`,
                height: '100%',
                background: colors[color] || color,
                borderRadius: height / 2,
                transition: 'width 0.3s ease',
            }} />
        </div>
    )
}
