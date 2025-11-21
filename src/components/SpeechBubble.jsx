import React from 'react'
import theme from '../theme'
import Text from './Text'

export default function SpeechBubble({
    message,
    position = 'top', // top, bottom, left, right
    style = {}
}) {
    return (
        <div style={{
            ...styles.bubble,
            ...styles[`bubble_${position}`],
            ...style
        }}>
            <Text variant="caption" weight="medium" color="textSecondary">
                {message}
            </Text>
            <div style={{
                ...styles.tail,
                ...styles[`tail_${position}`]
            }} />
        </div>
    )
}

const styles = {
    bubble: {
        background: theme.colors.white,
        border: `2px solid ${theme.colors.border}`,
        borderRadius: 16,
        padding: 12,
        position: 'relative',
        maxWidth: 200,
    },
    bubble_top: {
        marginBottom: 12,
    },
    bubble_bottom: {
        marginTop: 12,
    },
    tail: {
        width: 0,
        height: 0,
        position: 'absolute',
        borderStyle: 'solid',
    },
    tail_top: {
        bottom: -10,
        left: '50%',
        transform: 'translateX(-50%)',
        borderWidth: '10px 8px 0 8px',
        borderColor: `${theme.colors.white} transparent transparent transparent`,
    },
    tail_bottom: {
        top: -10,
        left: '50%',
        transform: 'translateX(-50%)',
        borderWidth: '0 8px 10px 8px',
        borderColor: `transparent transparent ${theme.colors.white} transparent`,
    },
}
