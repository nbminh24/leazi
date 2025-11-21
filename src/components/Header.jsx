import React from 'react'
import theme from '../theme'
import Text from './Text'

export default function Header({
    title,
    onBack,
    onClose,
    showProgress = false,
    progress = 0,
    style = {}
}) {
    return (
        <div style={{
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 20,
            paddingRight: 20,
            background: theme.colors.white,
            ...style
        }}>
            {/* Left - Back/Close button */}
            {(onBack || onClose) && (
                <button
                    onClick={onBack || onClose}
                    style={{
                        width: 24,
                        height: 24,
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <div style={{
                        width: 12,
                        height: 12,
                        borderLeft: `2px solid ${theme.colors.textSecondary}`,
                        borderTop: `2px solid ${theme.colors.textSecondary}`,
                        transform: 'rotate(-45deg)',
                    }} />
                </button>
            )}

            {/* Center - Title or Progress */}
            <div style={{ flex: 1, marginLeft: 20, marginRight: 20 }}>
                {showProgress ? (
                    <div style={{
                        height: 14,
                        background: theme.colors.backgroundDark,
                        borderRadius: 12,
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            width: `${progress}%`,
                            height: '100%',
                            background: theme.colors.yellowLight,
                            borderRadius: 12,
                            transition: 'width 0.3s ease',
                        }} />
                    </div>
                ) : title ? (
                    <Text variant="title" weight="bold" align="center">
                        {title}
                    </Text>
                ) : null}
            </div>

            {/* Right - placeholder for symmetry */}
            <div style={{ width: 24, height: 24 }} />
        </div>
    )
}
