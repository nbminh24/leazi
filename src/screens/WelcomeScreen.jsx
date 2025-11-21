import React from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'

export default function WelcomeScreen({ onStart }) {
    return (
        <div style={styles.container}>
            {/* Mascot */}
            <div style={styles.mascotContainer}>
                <img
                    src="/mascot/welcoming bear.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
            </div>

            {/* Title */}
            <div style={styles.textContainer}>
                <Text variant="heading" weight="semibold" align="center">
                    Learn with fun,{'\n'}without any limits
                </Text>

                <Text
                    variant="body"
                    color="textMuted"
                    align="center"
                    style={{ marginTop: 16 }}
                >
                    Your lazy companion for learning English
                </Text>
            </div>

            {/* Actions */}
            <div style={styles.actions}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={onStart}
                >
                    Get Started
                </Button>

                <Button
                    variant="secondary"
                    size="medium"
                    onClick={onStart}
                    style={{ marginTop: 12 }}
                >
                    Try Demo
                </Button>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: theme.colors.white,
        padding: 20,
    },
    mascotContainer: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
        animation: 'float 3s ease-in-out infinite',
    },
    mascot: {
        width: 240,
        height: 240,
        objectFit: 'contain',
    },
    textContainer: {
        paddingLeft: 20,
        paddingRight: 20,
        marginBottom: 40,
    },
    actions: {
        paddingBottom: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    }
}
