import React, { useState } from 'react'
import { ArrowLeft, PaperPlaneRight } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'

// Mock chat responses
const getChatResponse = (message) => {
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hi there! 👋 I'm Leazi, your learning companion! How can I help you today?"
    }
    if (lowerMessage.includes('what') || lowerMessage.includes('mean')) {
        return "I can help explain words and phrases! Just ask me about any English word you're curious about. 📚"
    }
    if (lowerMessage.includes('grammar')) {
        return "Grammar questions? I'm here to help! Feel free to ask about sentence structure, tenses, or any grammar rules. ✨"
    }
    if (lowerMessage.includes('practice')) {
        return "Want to practice? Try using the word in a sentence, and I'll give you feedback! Or we can have a short conversation in English. 💬"
    }
    if (lowerMessage.includes('thanks') || lowerMessage.includes('thank you')) {
        return "You're welcome! Keep up the great work! 🌟"
    }

    return "That's a great question! While I'm still learning, try asking me about word meanings, grammar, or practice conversations. I'm here to help! 🐻"
}

export default function ChatScreen({ onBack }) {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi! I'm Leazi! 🐻 I'm here to help you with English learning. Ask me anything!",
            sender: 'bot',
            timestamp: Date.now()
        }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)

    const handleSend = () => {
        if (!input.trim()) return

        // Add user message
        const userMessage = {
            id: messages.length + 1,
            text: input,
            sender: 'user',
            timestamp: Date.now()
        }
        setMessages(prev => [...prev, userMessage])
        setInput('')

        // Simulate bot typing
        setIsTyping(true)
        setTimeout(() => {
            const botResponse = {
                id: messages.length + 2,
                text: getChatResponse(input),
                sender: 'bot',
                timestamp: Date.now()
            }
            setMessages(prev => [...prev, botResponse])
            setIsTyping(false)
        }, 1000)
    }

    const quickReplies = [
        "What does 'hello' mean?",
        "Help with grammar",
        "Let's practice!",
    ]

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>
                    <ArrowLeft size={24} color={theme.colors.textSecondary} />
                </button>
                <div style={styles.headerInfo}>
                    <img src="/mascot/avatar.png" alt="Leazi" style={styles.avatar} />
                    <div>
                        <Text variant="body" weight="bold">Leazi</Text>
                        <Text variant="small" color="textMuted">Your learning buddy</Text>
                    </div>
                </div>
                <div style={{ width: 32 }} />
            </div>

            {/* Messages */}
            <div style={styles.messages}>
                {messages.map((message) => (
                    <div
                        key={message.id}
                        style={{
                            ...styles.messageRow,
                            justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                        }}
                    >
                        {message.sender === 'bot' && (
                            <img src="/mascot/avatar.png" alt="Leazi" style={styles.messageAvatar} />
                        )}
                        <div
                            style={{
                                ...styles.messageBubble,
                                background: message.sender === 'user'
                                    ? theme.colors.primary
                                    : theme.colors.white,
                                border: message.sender === 'bot' ? `2px solid ${theme.colors.border}` : 'none',
                            }}
                        >
                            <Text
                                variant="caption"
                                color={message.sender === 'user' ? 'white' : 'textSecondary'}
                            >
                                {message.text}
                            </Text>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div style={styles.messageRow}>
                        <img src="/mascot/avatar.png" alt="Leazi" style={styles.messageAvatar} />
                        <div style={{ ...styles.messageBubble, border: `2px solid ${theme.colors.border}` }}>
                            <div style={styles.typingDots}>
                                <div style={styles.dot} />
                                <div style={styles.dot} />
                                <div style={styles.dot} />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
                <div style={styles.quickReplies}>
                    {quickReplies.map((reply, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setInput(reply)
                                setTimeout(handleSend, 100)
                            }}
                            style={styles.quickReply}
                        >
                            <Text variant="small" color="primary">{reply}</Text>
                        </button>
                    ))}
                </div>
            )}

            {/* Input */}
            <div style={styles.inputContainer}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask me anything..."
                    style={styles.input}
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    style={{
                        ...styles.sendButton,
                        opacity: input.trim() ? 1 : 0.5
                    }}
                >
                    <PaperPlaneRight size={20} color={theme.colors.white} weight="bold" />
                </button>
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: theme.colors.background,
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        padding: 16,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    backButton: {
        fontSize: 24,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        width: 32,
    },
    headerInfo: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginLeft: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 999,
        objectFit: 'contain',
    },
    messages: {
        flex: 1,
        overflowY: 'auto',
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    messageRow: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: 8,
    },
    messageAvatar: {
        width: 32,
        height: 32,
        borderRadius: 999,
        objectFit: 'contain',
    },
    messageBubble: {
        maxWidth: '70%',
        padding: 12,
        borderRadius: 16,
    },
    typingDots: {
        display: 'flex',
        gap: 4,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 999,
        background: theme.colors.textMuted,
        animation: 'bounce 1.4s infinite',
    },
    quickReplies: {
        padding: 16,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    quickReply: {
        padding: '8px 16px',
        background: theme.colors.primaryPale,
        border: `1px solid ${theme.colors.primary}`,
        borderRadius: 999,
        cursor: 'pointer',
        fontFamily: theme.typography.fontFamily,
    },
    inputContainer: {
        display: 'flex',
        padding: 16,
        gap: 12,
        background: theme.colors.white,
        borderTop: `1px solid ${theme.colors.border}`,
    },
    input: {
        flex: 1,
        padding: 12,
        border: `2px solid ${theme.colors.border}`,
        borderRadius: 24,
        fontFamily: theme.typography.fontFamily,
        fontSize: 14,
        outline: 'none',
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 999,
        background: theme.colors.primary,
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: theme.colors.white,
    }
}
