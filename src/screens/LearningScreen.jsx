import React, { useState } from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Button from '../components/Button'
import Header from '../components/Header'
import Card from '../components/Card'

// Sample questions - Duolingo style
const questions = [
    {
        id: 1,
        type: 'translate',
        question: 'Select the correct translation',
        word: 'hello',
        phonetic: '[həˈləʊ]',
        options: ['你好', '哈喽', '好的', '再见'],
        correctIndex: 0,
    },
    {
        id: 2,
        type: 'listening',
        question: 'What do you hear?',
        audio: 'goodbye.mp3',
        options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
        correctIndex: 1,
    },
    {
        id: 3,
        type: 'matching',
        question: 'Match the pairs',
        pairs: [
            { english: 'Hello', vietnamese: '你好' },
            { english: 'Goodbye', vietnamese: '再见' },
            { english: 'Thank you', vietnamese: '谢谢' },
        ]
    }
]

export default function LearningScreen({ onComplete, onBack }) {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [isCorrect, setIsCorrect] = useState(null)
    const [showResult, setShowResult] = useState(false)

    const question = questions[currentQuestion]
    const progress = ((currentQuestion + 1) / questions.length) * 100

    const handleSelectAnswer = (index) => {
        if (showResult) return
        setSelectedAnswer(index)
    }

    const handleCheck = () => {
        const correct = selectedAnswer === question.correctIndex
        setIsCorrect(correct)
        setShowResult(true)
    }

    const handleContinue = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
            setSelectedAnswer(null)
            setIsCorrect(null)
            setShowResult(false)
        } else {
            onComplete()
        }
    }

    return (
        <div style={styles.container}>
            {/* Header with Progress */}
            <Header
                onClose={onBack}
                showProgress={true}
                progress={progress}
            />

            {/* Question */}
            <div style={styles.content}>
                <Text variant="title" weight="semibold" style={{ marginBottom: 24 }}>
                    {question.question}
                </Text>

                {/* Word to translate */}
                {question.type === 'translate' && (
                    <div style={styles.wordContainer}>
                        <Text variant="heading" weight="semibold" align="center" color="primary">
                            {question.word}
                        </Text>
                        <Text variant="small" color="textTertiary" align="center" style={{ marginTop: 8 }}>
                            {question.phonetic}
                        </Text>
                        <div style={styles.switchButton}>
                            <Text variant="small" color="textTertiary">
                                Switch to sound 🔊
                            </Text>
                        </div>
                    </div>
                )}

                {/* Answer Options */}
                <div style={styles.options}>
                    {question.options?.map((option, index) => (
                        <Card
                            key={index}
                            onClick={() => handleSelectAnswer(index)}
                            style={{
                                ...styles.optionCard,
                                outline: selectedAnswer === index
                                    ? `3px solid ${theme.colors.primary}`
                                    : `2px solid ${theme.colors.border}`,
                                background: showResult && index === selectedAnswer
                                    ? isCorrect
                                        ? '#E8F5E9'
                                        : '#FFEBEE'
                                    : theme.colors.white,
                            }}
                        >
                            <Text variant="body" weight="semibold" align="center">
                                {option}
                            </Text>
                        </Card>
                    ))}
                </div>

                {/* Mascot Hint */}
                {!showResult && selectedAnswer === null && (
                    <div style={styles.mascotHint}>
                        <img
                            src="/mascot/a bear reading a book.png"
                            alt="Leazi"
                            style={styles.mascotSmall}
                        />
                    </div>
                )}
            </div>

            {/* Bottom Actions */}
            <div style={styles.footer}>
                {!showResult ? (
                    <>
                        <Button
                            variant="secondary"
                            size="medium"
                            style={{ marginBottom: 12 }}
                        >
                            See Answer
                        </Button>
                        <Button
                            variant="primary"
                            size="large"
                            disabled={selectedAnswer === null}
                            onClick={handleCheck}
                        >
                            Check
                        </Button>
                    </>
                ) : (
                    <div style={styles.resultContainer}>
                        <div style={{
                            ...styles.resultBanner,
                            background: isCorrect ? theme.colors.green : theme.colors.secondary,
                        }}>
                            <Text variant="title" weight="bold" color="white">
                                {isCorrect ? '🎉 Correct!' : '😅 Not quite!'}
                            </Text>
                            {!isCorrect && (
                                <Text variant="caption" color="white" style={{ marginTop: 4 }}>
                                    The correct answer is: {question.options[question.correctIndex]}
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

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: theme.colors.background,
    },
    content: {
        flex: 1,
        padding: 20,
        overflowY: 'auto',
    },
    wordContainer: {
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 24,
    },
    switchButton: {
        marginTop: 16,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 10,
        paddingBottom: 10,
        background: theme.colors.primaryPale,
        borderRadius: 999,
        cursor: 'pointer',
        border: `1px solid ${theme.colors.primary}`,
        transition: 'all 0.2s',
    },
    options: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    optionCard: {
        padding: 20,
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
    mascotHint: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: 32,
    },
    mascotSmall: {
        width: 100,
        height: 100,
        objectFit: 'contain',
        opacity: 0.7,
    },
    footer: {
        padding: 20,
        paddingBottom: 10,
    },
    resultContainer: {
        width: '100%',
    },
    resultBanner: {
        padding: 24,
        borderRadius: theme.borderRadius.lg,
    }
}
