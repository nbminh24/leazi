import React from 'react'
import theme from '../theme'

export default function Card({
    children,
    onClick,
    variant = 'default',
    style = {}
}) {
    const [isHovered, setIsHovered] = React.useState(false)

    const variants = {
        default: {
            background: theme.colors.white,
            border: `1px solid ${theme.colors.borderLight}`,
        },
        gradient: {
            background: theme.colors.gradientPrimary,
            border: 'none',
        },
        yellow: {
            background: theme.colors.yellowPale,
            border: `1px solid ${theme.colors.yellowLight}`,
        }
    }

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                borderRadius: theme.borderRadius.lg,
                overflow: 'hidden',
                cursor: onClick ? 'pointer' : 'default',
                transition: 'all 0.2s',
                transform: isHovered && onClick ? 'scale(0.98)' : 'scale(1)',
                ...variants[variant],
                ...style
            }}
        >
            {children}
        </div>
    )
}
