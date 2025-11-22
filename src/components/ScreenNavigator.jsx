import React from 'react'
import theme from '../theme'

// Dev tool to navigate between screens
export default function ScreenNavigator({ currentScreen, onNavigate }) {
    const screens = [
        { id: 'welcome', name: 'Welcome', emoji: '👋' },
        { id: 'goal', name: 'Goal', emoji: '🎯' },
        { id: 'home', name: 'Home', emoji: '🏠' },
        { id: 'path', name: 'Path', emoji: '🗺️' },
        { id: 'conquest', name: 'Journey', emoji: '🏔️' },
        { id: 'learning', name: 'Learn', emoji: '📚' },
        { id: 'complete', name: 'Complete', emoji: '🎉' },
        { id: 'practice', name: 'Practice', emoji: '🔄' },
        { id: 'chat', name: 'Chat', emoji: '💬' },
        { id: 'shop', name: 'Shop', emoji: '💎' },
        { id: 'leaderboard', name: 'League', emoji: '🏆' },
        { id: 'profile', name: 'Profile', emoji: '👤' },
    ]

    return (
        <div style={styles.container}>
            <div style={styles.label}>Screen Navigator (Dev Mode)</div>
            <div style={styles.buttons}>
                {screens.map(screen => (
                    <button
                        key={screen.id}
                        onClick={() => onNavigate(screen.id)}
                        style={{
                            ...styles.button,
                            background: currentScreen === screen.id
                                ? theme.colors.primary
                                : theme.colors.white,
                            color: currentScreen === screen.id
                                ? theme.colors.white
                                : theme.colors.textSecondary,
                        }}
                    >
                        <span>{screen.emoji}</span>
                        <span style={styles.buttonText}>{screen.name}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

const styles = {
    container: {
        position: 'fixed',
        bottom: 20,
        left: 20,
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 16,
        padding: 16,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
        backdropFilter: 'blur(10px)',
        zIndex: 9999,
        border: `1px solid ${theme.colors.border}`,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.textMuted,
        marginBottom: 12,
        textAlign: 'center',
    },
    buttons: {
        display: 'flex',
        gap: 8,
    },
    button: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: 12,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 12,
        cursor: 'pointer',
        transition: 'all 0.2s',
        fontSize: 20,
        fontFamily: theme.typography.fontFamily,
    },
    buttonText: {
        fontSize: 11,
        fontWeight: '500',
    }
}
