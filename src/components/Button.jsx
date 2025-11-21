import React from 'react'
import theme from '../theme'

export default function Button({
    children,
    variant = 'primary',
    size = 'large',
    disabled = false,
    onClick,
    style = {}
}) {
    const variants = {
        primary: {
            background: theme.colors.primary,
            color: theme.colors.white,
            border: 'none',
        },
        secondary: {
            background: theme.colors.backgroundLight,
            color: theme.colors.textSecondary,
            border: 'none',
        },
        outline: {
            background: 'transparent',
            color: theme.colors.primary,
            border: `2px solid ${theme.colors.primary}`,
        },
        success: {
            background: theme.colors.green,
            color: theme.colors.white,
            border: 'none',
        }
    }

    const sizes = {
        small: {
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 10,
            paddingBottom: 10,
            fontSize: theme.typography.sizes.sm,
            borderRadius: theme.borderRadius.full,
        },
        medium: {
            paddingLeft: 28,
            paddingRight: 28,
            paddingTop: 14,
            paddingBottom: 14,
            fontSize: theme.typography.sizes.base,
            borderRadius: theme.borderRadius.full,
        },
        large: {
            paddingLeft: 32,
            paddingRight: 32,
            paddingTop: 20,
            paddingBottom: 20,
            fontSize: theme.typography.sizes.base,
            borderRadius: theme.borderRadius.full,
            width: '100%',
        }
    }

    const [isPressed, setIsPressed] = React.useState(false)

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            style={{
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weights.semibold,
                cursor: disabled ? 'not-allowed' : 'pointer',
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 10,
                opacity: disabled ? 0.5 : 1,
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                transform: isPressed ? 'scale(0.95)' : 'scale(1)',
                ...variants[variant],
                ...sizes[size],
                ...style
            }}
        >
            {children}
        </button>
    )
}
