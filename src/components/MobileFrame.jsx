import React from 'react'
import theme from '../theme'

// iPhone 16 Pro Max frame with status bar and home indicator
export default function MobileFrame({ children, showStatusBar = true }) {
    return (
        <div style={styles.container}>
            <div style={styles.frame}>
                {/* Status Bar */}
                {showStatusBar && (
                    <div style={styles.statusBar}>
                        <div style={styles.statusLeft}>
                            <span style={styles.time}>9:41</span>
                        </div>
                        <div style={styles.statusRight}>
                            <div style={styles.signal} />
                            <div style={styles.wifi} />
                            <div style={styles.battery}>
                                <div style={styles.batteryLevel} />
                            </div>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div style={styles.content}>
                    {children}
                </div>

                {/* Home Indicator */}
                <div style={styles.homeIndicator}>
                    <div style={styles.indicator} />
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#F5F7FA',
        padding: 20,
    },
    frame: {
        width: theme.device.width,
        height: theme.device.height,
        background: theme.colors.background,
        borderRadius: 60,
        overflow: 'hidden',
        border: `1px solid ${theme.colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
    },
    statusBar: {
        height: 44,
        background: theme.colors.white,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 21,
        paddingRight: 21,
        flexShrink: 0,
    },
    statusLeft: {
        display: 'flex',
        alignItems: 'center',
    },
    time: {
        fontSize: 17,
        fontWeight: '590',
        color: theme.colors.textPrimary,
    },
    statusRight: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    signal: {
        width: 19,
        height: 12,
        background: theme.colors.textPrimary,
    },
    wifi: {
        width: 17,
        height: 12,
        background: theme.colors.textPrimary,
    },
    battery: {
        width: 25,
        height: 13,
        border: `1px solid ${theme.colors.textPrimary}`,
        borderRadius: 4,
        position: 'relative',
        opacity: 0.35,
    },
    batteryLevel: {
        width: 21,
        height: 9,
        background: theme.colors.textPrimary,
        borderRadius: 2,
        position: 'absolute',
        top: 2,
        left: 2,
    },
    content: {
        flex: 1,
        overflow: 'auto',
        position: 'relative',
    },
    homeIndicator: {
        height: 34,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: theme.colors.white,
        flexShrink: 0,
    },
    indicator: {
        width: 134,
        height: 5,
        background: theme.colors.textPrimary,
        borderRadius: 100,
    }
}
