import React, { useEffect, useState } from 'react'
import { BookOpen, Target, Lightning, Flame, Sparkle, Trophy, ArrowRight } from 'phosphor-react'
import theme from '../theme'
import Text from '../components/Text'

export default function LessonCompleteScreen({ onContinue, stats = {} }) {
    const {
        wordsLearned = 5,
        correctAnswers = 4,
        totalQuestions = 5,
        xpEarned = 25,
        streak = 8,
    } = stats

    const accuracy = Math.round((correctAnswers / totalQuestions) * 100)
    const [showConfetti, setShowConfetti] = useState(true)

    useEffect(() => {
        setTimeout(() => setShowConfetti(false), 3000)
    }, [])

    return (
        <div style={styles.container}>
            {/* Confetti Effect */}
            {showConfetti && (
                <div style={styles.confettiContainer}>
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                ...styles.confetti,
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 0.5}s`,
                                background: ['#3B82F6', '#10B981', '#EAB308', '#EF4444', '#EC4899', '#8B5CF6'][Math.floor(Math.random() * 6)]
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Big Celebration Header */}
            <div style={styles.header}>
                <div style={styles.sparkleRow}>
                    <Sparkle size={28} color="#F59E0B" weight="fill" style={styles.sparkle1} />
                    <Sparkle size={20} color="#EC4899" weight="fill" style={styles.sparkle2} />
                </div>

                <Trophy size={64} color="#EAB308" weight="fill" style={styles.trophy} />

                <div style={styles.sparkleRow}>
                    <Sparkle size={20} color="#8B5CF6" weight="fill" style={styles.sparkle3} />
                    <Sparkle size={28} color="#F59E0B" weight="fill" style={styles.sparkle4} />
                </div>

                <Text style={styles.bigTitle}>
                    YOU DID IT!
                </Text>
                <Text variant="body" style={{ marginTop: 8, color: '#6B7280', fontSize: 15 }}>
                    Crushing it! Keep going!
                </Text>
            </div>

            {/* Mascot with glow */}
            <div style={styles.mascotContainer}>
                <div style={styles.mascotGlow} />
                <img
                    src="/mascot/a bear congrat for finishing learining.png"
                    alt="Leazi"
                    style={styles.mascot}
                />
            </div>

            {/* XP Reward Badge - BIG */}
            <div style={styles.xpReward}>
                <Lightning size={32} color="#FFFFFF" weight="fill" />
                <Text style={styles.xpText}>+{xpEarned} XP</Text>
            </div>

            {/* Stats Grid - Glassmorphism */}
            <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                    <div style={styles.iconGlow}>
                        <BookOpen size={42} color="#3B82F6" weight="fill" />
                    </div>
                    <Text style={styles.statValue}>{wordsLearned}</Text>
                    <Text style={styles.statLabel}>Words</Text>
                </div>

                <div style={styles.statCard}>
                    <div style={styles.iconGlow}>
                        <Target size={42} color="#10B981" weight="fill" />
                    </div>
                    <Text style={styles.statValue}>{accuracy}%</Text>
                    <Text style={styles.statLabel}>Accuracy</Text>
                </div>

                <div style={styles.statCard}>
                    <div style={styles.iconGlow}>
                        <Flame size={42} color="#EF4444" weight="fill" />
                    </div>
                    <Text style={styles.statValue}>{streak}</Text>
                    <Text style={styles.statLabel}>Day Streak</Text>
                </div>
            </div>

            {/* Big Continue Button */}
            <button onClick={onContinue} style={styles.continueButton}>
                <Text style={styles.buttonText}>CONTINUE</Text>
                <ArrowRight size={24} color="#FFFFFF" weight="bold" />
            </button>
        </div>
    )
}

const styles = {
    container: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: `radial-gradient(circle at top, ${theme.colors.primaryPale}, #FFF5E6, ${theme.colors.white})`,
        padding: '16px 20px',
        justifyContent: 'space-evenly',
        overflow: 'hidden',
    },
    confettiContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
    },
    confetti: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 2,
        animation: 'confettiFall 2.5s ease-out forwards',
        top: -20,
    },
    header: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
    },
    sparkleRow: {
        display: 'flex',
        gap: 60,
    },
    sparkle1: { animation: 'float 2s ease-in-out infinite' },
    sparkle2: { animation: 'float 2s ease-in-out infinite', animationDelay: '0.3s' },
    sparkle3: { animation: 'float 2s ease-in-out infinite', animationDelay: '0.6s' },
    sparkle4: { animation: 'float 2s ease-in-out infinite', animationDelay: '0.9s' },
    trophy: {
        animation: 'bounce 1s ease-in-out',
        filter: 'drop-shadow(0 4px 12px rgba(234, 179, 8, 0.4))',
    },
    bigTitle: {
        fontSize: 32,
        fontWeight: 900,
        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textAlign: 'center',
        letterSpacing: 1,
    },
    mascotContainer: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mascotGlow: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251, 191, 36, 0.3), transparent)',
        filter: 'blur(20px)',
        animation: 'pulse 2s ease-in-out infinite',
    },
    mascot: {
        width: 110,
        height: 110,
        objectFit: 'contain',
        position: 'relative',
        zIndex: 1,
        animation: 'bounce 1s ease-in-out',
    },
    xpReward: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '16px 32px',
        background: 'linear-gradient(135deg, #EAB308, #F59E0B)',
        borderRadius: 999,
        boxShadow: '0 8px 24px rgba(234, 179, 8, 0.4)',
        margin: '0 auto',
        animation: 'scaleIn 0.5s ease-out',
    },
    xpText: {
        fontSize: 28,
        fontWeight: 900,
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 10,
        padding: '0 8px',
    },
    statCard: {
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        borderRadius: 16,
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
    },
    iconGlow: {
        animation: 'pulse 2s ease-in-out infinite',
    },
    statValue: {
        fontSize: 24,
        fontWeight: 900,
        color: theme.colors.text,
    },
    statLabel: {
        fontSize: 11,
        fontWeight: 600,
        color: theme.colors.textMuted,
        textAlign: 'center',
    },
    continueButton: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        width: '100%',
        padding: '18px 32px',
        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
        border: 'none',
        borderRadius: 999,
        cursor: 'pointer',
        boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
        transition: 'transform 0.2s ease',
        ':hover': {
            transform: 'scale(1.05)',
        },
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 900,
        color: '#FFFFFF',
        letterSpacing: 2,
    },
}
