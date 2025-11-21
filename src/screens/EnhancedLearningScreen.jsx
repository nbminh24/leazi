import React, { useState } from 'react'
import { X, SpeakerHigh, Smiley, SmileyXEyes } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Card from '../components/Card'
import Hearts from '../components/Hearts'
import { QUESTION_TYPES } from '../data/learningData'

export default function EnhancedLearningScreen({ questions, user, onComplete, onBack, onLoseHeart }) {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [isCorrect, setIsCorrect] = useState(null)
    const [showResult, setShowResult] = useState(false)
    const [results, setResults] = useState({
        correctAnswers: 0,
        totalQuestions: questions.length,
        wordsLearned: questions.length,
        timeSpent: 0,
    })
    const [startTime] = useState(Date.now())

    const question = questions[currentQuestion]
    const progress = ((currentQuestion + 1) / questions.length) * 100

    const handleSelectAnswer = (answer) => {
        if (showResult) return
        setSelectedAnswer(answer)
    }

    const handleCheck = () => {
        const correct = selectedAnswer === question.correctAnswer
        setIsCorrect(correct)
        setShowResult(true)

        if (correct) {
            setResults(prev => ({ ...prev, correctAnswers: prev.correctAnswers + 1 }))
        } else {
            onLoseHeart()
        }
    }

    const handleContinue = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
            setSelectedAnswer(null)
            setIsCorrect(null)
            setShowResult(false)
        } else {
            const timeSpent = Math.floor((Date.now() - startTime) / 1000)
            onComplete({ ...results, timeSpent })
        }
    }

    const renderQuestion = () => {
        switch (question.type) {
            case QUESTION_TYPES.TRANSLATE:
                return <TranslateQuestion question={question} selectedAnswer={selectedAnswer} onSelect={handleSelectAnswer} showResult={showResult} isCorrect={isCorrect} />

            case QUESTION_TYPES.LISTENING:
                return <ListeningQuestion question={question} selectedAnswer={selectedAnswer} onSelect={handleSelectAnswer} showResult={showResult} isCorrect={isCorrect} />

            case QUESTION_TYPES.FILL_BLANK:
                return <FillBlankQuestion question={question} selectedAnswer={selectedAnswer} onSelect={handleSelectAnswer} showResult={showResult} isCorrect={isCorrect} />

            case QUESTION_TYPES.MATCHING:
                return <MatchingQuestion question={question} selectedAnswer={selectedAnswer} onSelect={handleSelectAnswer} showResult={showResult} isCorrect={isCorrect} />

            default:
                return <TranslateQuestion question={question} selectedAnswer={selectedAnswer} onSelect={handleSelectAnswer} showResult={showResult} isCorrect={isCorrect} />
        }
    }

    if (user.hearts <= 0 && !showResult) {
        return <OutOfHeartsScreen onBack={onBack} />
    }

    return (
        <div style={styles.container}>
            {/* Header with Progress & Hearts */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.closeButton}>
                    <X size={24} color={theme.colors.textMuted} />
                </button>
                <div style={styles.progressContainer}>
                    <div style={styles.progressBackground}>
                        <div style={{ ...styles.progressFill, width: `${progress}%` }} />
                    </div>
                </div>
                <Hearts current={user.hearts} max={user.maxHearts} />
            </div>

            {/* Content */}
            <div style={styles.content}>
                {renderQuestion()}
            </div>

            {/* Bottom Actions */}
            <div style={styles.footer}>
                {!showResult ? (
                    <Button
                        variant="primary"
                        size="large"
                        disabled={selectedAnswer === null}
                        onClick={handleCheck}
                    >
                        Check
                    </Button>
                ) : (
                    <div style={styles.resultContainer}>
                        <div style={{
                            ...styles.resultBanner,
                            background: isCorrect ? theme.colors.green : theme.colors.secondary,
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                                {isCorrect ? <Smiley size={28} weight="fill" /> : <SmileyXEyes size={28} weight="fill" />}
                                <Text variant="title" weight="bold" color="white">
                                    {isCorrect ? 'Awesome!' : 'Oops!'}
                                </Text>
                            </div>
                            {!isCorrect && (
                                <Text variant="caption" color="white" style={{ marginTop: 4 }}>
                                    Correct answer: {question.correctAnswer}
                                </Text>
                            )}
                        </div>
                        <Button
                            variant={isCorrect ? 'success' : 'primary'}
                            size="large"
                            onClick={handleContinue}
                            style={{ marginTop: 16 }}
                        >
                            Continue
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}

// Question Type Components
function TranslateQuestion({ question, selectedAnswer, onSelect, showResult, isCorrect }) {
    return (
        <>
            <Text variant="title" weight="semibold" style={{ marginBottom: 24 }}>
                {question.question}
            </Text>
            <div style={styles.wordContainer}>
                <Text variant="heading" weight="bold" color="primary" align="center">
                    {question.word}
                </Text>
                {question.phonetic && (
                    <Text variant="small" color="textTertiary" align="center" style={{ marginTop: 8 }}>
                        {question.phonetic}
                    </Text>
                )}
            </div>
            <div style={styles.options}>
                {question.options.map((option, index) => (
                    <Card
                        key={index}
                        onClick={() => onSelect(option)}
                        style={{
                            ...styles.optionCard,
                            border: selectedAnswer === option
                                ? `3px solid ${theme.colors.primary}`
                                : `1px solid ${theme.colors.border}`,
                            background: showResult && option === selectedAnswer
                                ? isCorrect ? '#E8F5E9' : '#FFEBEE'
                                : theme.colors.white,
                        }}
                    >
                        <Text variant="body" weight="semibold" align="center">{option}</Text>
                    </Card>
                ))}
            </div>
        </>
    )
}

function ListeningQuestion({ question, selectedAnswer, onSelect, showResult, isCorrect }) {
    return (
        <>
            <Text variant="title" weight="semibold" style={{ marginBottom: 24 }}>
                {question.question}
            </Text>
            <div style={styles.audioContainer}>
                <button style={styles.audioButton}>
                    <SpeakerHigh size={40} color={theme.colors.primary} weight="fill" />
                </button>
                <Text variant="caption" color="textMuted" style={{ marginTop: 12 }}>
                    Tap to play audio
                </Text>
            </div>
            <div style={styles.options}>
                {question.options.map((option, index) => (
                    <Card
                        key={index}
                        onClick={() => onSelect(option)}
                        style={{
                            ...styles.optionCard,
                            border: selectedAnswer === option
                                ? `3px solid ${theme.colors.primary}`
                                : `1px solid ${theme.colors.border}`,
                            background: showResult && option === selectedAnswer
                                ? isCorrect ? '#E8F5E9' : '#FFEBEE'
                                : theme.colors.white,
                        }}
                    >
                        <Text variant="body" weight="semibold" align="center">{option}</Text>
                    </Card>
                ))}
            </div>
        </>
    )
}

function FillBlankQuestion({ question, selectedAnswer, onSelect, showResult, isCorrect }) {
    return (
        <>
            <Text variant="title" weight="semibold" style={{ marginBottom: 24 }}>
                {question.question}
            </Text>
            <div style={styles.sentenceContainer}>
                <Text variant="lg" weight="medium" align="center">
                    {question.sentence}{' '}
                    <span style={{
                        color: theme.colors.primary,
                        textDecoration: 'underline',
                        fontWeight: theme.typography.weights.bold
                    }}>
                        _______
                    </span>
                </Text>
            </div>
            <div style={styles.wordBank}>
                {question.options.map((option, index) => (
                    <Card
                        key={index}
                        onClick={() => onSelect(option)}
                        style={{
                            ...styles.wordChip,
                            border: selectedAnswer === option
                                ? `2px solid ${theme.colors.primary}`
                                : `1px solid ${theme.colors.border}`,
                            background: showResult && option === selectedAnswer
                                ? isCorrect ? '#E8F5E9' : '#FFEBEE'
                                : theme.colors.primaryPale,
                        }}
                    >
                        <Text variant="caption" weight="semibold">{option}</Text>
                    </Card>
                ))}
            </div>
        </>
    )
}

function MatchingQuestion({ question, selectedAnswer, onSelect }) {
    return (
        <>
            <Text variant="title" weight="semibold" style={{ marginBottom: 24 }}>
                {question.question}
            </Text>
            <div style={styles.matchingGrid}>
                {question.pairs.map((pair, index) => (
                    <div key={index} style={styles.matchingRow}>
                        <Card style={styles.matchingCard}>
                            <Text variant="body" weight="medium">{pair.english}</Text>
                        </Card>
                        <div style={styles.matchingConnector}>⟷</div>
                        <Card style={styles.matchingCard}>
                            <Text variant="body" weight="medium">{pair.vietnamese}</Text>
                        </Card>
                    </div>
                ))}
            </div>
            <Button
                variant="secondary"
                size="medium"
                onClick={() => onSelect('matched')}
                style={{ marginTop: 24 }}
            >
                I've matched them all!
            </Button>
        </>
    )
}

function OutOfHeartsScreen({ onBack }) {
    return (
        <div style={styles.outOfHeartsContainer}>
            <img src="/mascot/questionable sadly.png" alt="Sad Leazi" style={styles.sadMascot} />
            <Text variant="heading" weight="bold" align="center" style={{ marginTop: 24 }}>
                Out of Hearts!
            </Text>
            <Text variant="body" color="textMuted" align="center" style={{ marginTop: 12 }}>
                Hearts refill over time or you can buy more in the shop
            </Text>
            <div style={{ marginTop: 32, width: '100%' }}>
                <Button variant="primary" size="large" onClick={onBack}>
                    Back to Path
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
        background: theme.colors.background,
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    closeButton: {
        fontSize: 20,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 4,
        color: theme.colors.textMuted,
    },
    progressContainer: {
        flex: 1,
    },
    progressBackground: {
        height: 14,
        background: theme.colors.backgroundDark,
        borderRadius: 999,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        background: theme.colors.yellowLight,
        borderRadius: 999,
        transition: 'width 0.3s ease',
    },
    content: {
        flex: 1,
        padding: 20,
        overflowY: 'auto',
    },
    wordContainer: {
        padding: 40,
        marginBottom: 32,
    },
    audioContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 40,
        marginBottom: 32,
    },
    audioButton: {
        width: 80,
        height: 80,
        borderRadius: 999,
        background: theme.colors.primaryPale,
        border: `2px solid ${theme.colors.primary}`,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sentenceContainer: {
        padding: 32,
        marginBottom: 24,
    },
    wordBank: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
    },
    wordChip: {
        padding: '12px 20px',
        cursor: 'pointer',
    },
    matchingGrid: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    matchingRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
    },
    matchingCard: {
        flex: 1,
        padding: 16,
        textAlign: 'center',
    },
    matchingConnector: {
        fontSize: 20,
        color: theme.colors.textMuted,
    },
    options: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    optionCard: {
        padding: 20,
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    footer: {
        padding: 20,
        background: theme.colors.white,
        borderTop: `1px solid ${theme.colors.border}`,
    },
    resultContainer: {
        width: '100%',
    },
    resultBanner: {
        padding: 20,
        borderRadius: theme.borderRadius.lg,
    },
    outOfHeartsContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        padding: 40,
    },
    sadMascot: {
        width: 180,
        height: 180,
        objectFit: 'contain',
    }
}
