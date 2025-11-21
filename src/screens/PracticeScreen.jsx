import React, { useState } from 'react'
import { ArrowLeft, Repeat, WarningCircle, Clock, LockSimple, Smiley, SmileyXEyes } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Card from '../components/Card'
import IconBadge from '../components/IconBadge'
import { vocabulary } from '../data/learningData'

export default function PracticeScreen({ user, onComplete, onBack }) {
    const [mode, setMode] = useState(null)

    // Get 20 random words from recent lessons
    const getRecentWords = () => {
        const completedLessons = user.completedLessons || []
        const lastLessons = completedLessons.slice(-3) // Last 3 lessons
        return vocabulary.filter(v => lastLessons.includes(v.unit)).slice(0, 20)
    }

    // Get weak/wrong words
    const getWeakWords = () => {
        const weakWords = user.weakWords || []
        return vocabulary.filter(v => weakWords.includes(v.id)).slice(0, 20)
    }

    if (!mode) {
        return <PracticeModeSelection onSelectMode={setMode} onBack={onBack} />
    }

    if (mode === 'recent') {
        return <PracticeSession words={getRecentWords()} title="Recent Words" onComplete={onComplete} onBack={() => setMode(null)} />
    }

    if (mode === 'weak') {
        return <PracticeSession words={getWeakWords()} title="Weak Words" onComplete={onComplete} onBack={() => setMode(null)} />
    }

    return null
}

function PracticeModeSelection({ onSelectMode, onBack }) {
    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>
                    <ArrowLeft size={24} color={theme.colors.textSecondary} />
                </button>
                <Text variant="title" weight="bold">Practice</Text>
                <div style={{ width: 32 }} />
            </div>

            {/* Mascot */}
            <div style={styles.mascotSection}>
                <img
                    src="/mascot/a bear reading a book.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
                <Text variant="body" weight="medium" align="center" style={{ marginTop: 12 }}>
                    Time to review what you've learned!
                </Text>
            </div>

            {/* Mode Cards */}
            <div style={styles.content}>
                <Card onClick={() => onSelectMode('recent')} style={styles.modeCard}>
                    <IconBadge icon={Repeat} bgColor="#E8F0FF" iconColor="#4B7BFF" size={48} iconSize={26} />
                    <div style={styles.modeInfo}>
                        <Text variant="lg" weight="bold">Recent Words</Text>
                        <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                            Practice 20 random words from your last 3 lessons
                        </Text>
                    </div>
                    <div style={styles.arrow}>›</div>
                </Card>

                <Card onClick={() => onSelectMode('weak')} style={styles.modeCard}>
                    <IconBadge icon={WarningCircle} bgColor="#FFE8F0" iconColor="#FF5C8D" size={48} iconSize={26} />
                    <div style={styles.modeInfo}>
                        <Text variant="lg" weight="bold">Weak Words</Text>
                        <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                            Focus on words you got wrong or forgot
                        </Text>
                    </div>
                    <div style={styles.arrow}>›</div>
                </Card>

                <Card style={{ ...styles.modeCard, opacity: 0.6 }}>
                    <IconBadge icon={Clock} bgColor="#F3F4F6" iconColor="#9CA3AF" size={48} iconSize={26} />
                    <div style={styles.modeInfo}>
                        <Text variant="lg" weight="bold">Quick Review</Text>
                        <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                            5-minute speed review (Coming soon)
                        </Text>
                    </div>
                    <LockSimple size={20} color={theme.colors.textMuted} />
                </Card>
            </div>
        </div>
    )
}

function PracticeSession({ words, title, onComplete, onBack }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [showAnswer, setShowAnswer] = useState(false)
    const [results, setResults] = useState({ correct: 0, total: words.length })

    const currentWord = words[currentIndex]

    const handleKnow = () => {
        setResults(prev => ({ ...prev, correct: prev.correct + 1 }))
        handleNext()
    }

    const handleNext = () => {
        if (currentIndex < words.length - 1) {
            setCurrentIndex(currentIndex + 1)
            setShowAnswer(false)
        } else {
            onComplete(results)
        }
    }

    if (!currentWord) {
        return (
            <div style={styles.emptyContainer}>
                <Text variant="body" color="textMuted">No words to practice yet!</Text>
                <Button variant="primary" size="medium" onClick={onBack} style={{ marginTop: 20 }}>
                    Go Back
                </Button>
            </div>
        )
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>
                    <ArrowLeft size={24} color={theme.colors.textSecondary} />
                </button>
                <div style={{ flex: 1 }}>
                    <Text variant="caption" color="textMuted" align="center">{title}</Text>
                    <Text variant="caption" weight="bold" align="center">
                        {currentIndex + 1} / {words.length}
                    </Text>
                </div>
                <div style={{ width: 32 }} />
            </div>

            {/* Progress Bar */}
            <div style={styles.progressBar}>
                <div style={{
                    ...styles.progressFill,
                    width: `${((currentIndex + 1) / words.length) * 100}%`
                }} />
            </div>

            {/* Card */}
            <div style={styles.practiceContent}>
                <Card style={styles.flashcard}>
                    <Text variant="heading" weight="bold" align="center" color="primary">
                        {currentWord.english}
                    </Text>
                    {currentWord.phonetic && (
                        <Text variant="caption" color="textTertiary" align="center" style={{ marginTop: 8 }}>
                            {currentWord.phonetic}
                        </Text>
                    )}

                    {showAnswer && (
                        <div style={styles.answerSection}>
                            <div style={styles.divider} />
                            <Text variant="lg" weight="semibold" align="center">
                                {currentWord.vietnamese}
                            </Text>
                        </div>
                    )}
                </Card>

                {!showAnswer && (
                    <Button
                        variant="secondary"
                        size="large"
                        onClick={() => setShowAnswer(true)}
                        style={{ marginTop: 24 }}
                    >
                        Show Answer
                    </Button>
                )}
            </div>

            {/* Actions */}
            {showAnswer && (
                <div style={styles.practiceActions}>
                    <Button
                        variant="secondary"
                        size="large"
                        onClick={handleNext}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                            <SmileyXEyes size={20} />
                            Don't Know
                        </div>
                    </Button>
                    <Button
                        variant="success"
                        size="large"
                        onClick={handleKnow}
                        style={{ marginTop: 12 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                            <Smiley size={20} />
                            I Know!
                        </div>
                    </Button>
                </div>
            )}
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
    mascotSection: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 32,
        background: theme.colors.white,
    },
    mascot: {
        width: 100,
        height: 100,
        objectFit: 'contain',
    },
    content: {
        flex: 1,
        padding: 20,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    modeCard: {
        padding: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        cursor: 'pointer',
    },
    modeIcon: {
        fontSize: 40,
    },
    modeInfo: {
        flex: 1,
    },
    arrow: {
        fontSize: 24,
        color: theme.colors.textMuted,
    },
    lockIcon: {
        fontSize: 20,
    },
    progressBar: {
        height: 6,
        background: theme.colors.backgroundDark,
    },
    progressFill: {
        height: '100%',
        background: theme.colors.primary,
        transition: 'width 0.3s ease',
    },
    practiceContent: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    flashcard: {
        width: '100%',
        padding: 48,
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    answerSection: {
        marginTop: 24,
    },
    divider: {
        height: 1,
        background: theme.colors.border,
        marginBottom: 24,
    },
    practiceActions: {
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
    },
    emptyContainer: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    }
}
