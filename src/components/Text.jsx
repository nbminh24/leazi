import React from 'react'
import theme from '../theme'

export default function Text({
    children,
    variant = 'body',
    weight = 'regular',
    color = 'textPrimary',
    align = 'left',
    style = {}
}) {
    const variants = {
        heading: {
            fontSize: theme.typography.sizes.xl,
            lineHeight: 1.2,
        },
        title: {
            fontSize: theme.typography.sizes.lg,
            lineHeight: 1.3,
        },
        body: {
            fontSize: theme.typography.sizes.base,
            lineHeight: 1.5,
        },
        caption: {
            fontSize: theme.typography.sizes.sm,
            lineHeight: 1.5,
        },
        small: {
            fontSize: theme.typography.sizes.xs,
            lineHeight: 1.5,
        }
    }

    return (
        <div style={{
            fontFamily: theme.typography.fontFamily,
            color: theme.colors[color] || color,
            fontWeight: theme.typography.weights[weight] || weight,
            textAlign: align,
            ...variants[variant],
            ...style
        }}>
            {children}
        </div>
    )
}
