// Leazi Theme System - 2D Flat Illustration Style 🐻
export const theme = {
    // Colors - Bold & Flat (2D illustration)
    colors: {
        // Primary - Bold blue
        primary: '#4B7BFF',
        primaryDark: '#2952CC',
        primaryLight: '#7DA3FF',
        primaryPale: '#E8EFFF',
        primaryShadow: '#2952CC',

        // Secondary - Bold pink
        secondary: '#FF5C8D',
        secondaryLight: '#FFB3D1',
        secondaryPale: '#FFE8F0',

        // Background - Clean & flat
        white: '#FFFFFF',
        background: '#F8FAFB',
        backgroundLight: '#FFF5F0',
        backgroundDark: '#F0F2F5',
        backgroundWarm: '#FFF8E8',
        backgroundPink: '#FFF0F5',

        // Text - Softer blacks
        textPrimary: '#1F2937',       // Softer than pure black
        textSecondary: '#374151',
        textTertiary: '#6B7280',
        textMuted: '#9CA3AF',

        // Accent - More vibrant
        yellow: '#FFC100',
        yellowLight: '#FFD740',       // Brighter
        yellowPale: '#FFF4D6',

        // Status
        blue: '#5BCBFB',
        blueLight: '#42C7FF',
        bluePale: '#D5E3FF',
        blueTint: '#E5EDFF',
        red: '#F44D3D',
        green: '#4CAF50',
        greenLight: '#81C784',

        // Border - Softer
        border: '#E5E7EB',
        borderLight: '#F3F4F6',

        // Gradients - Fun & playful
        gradientBlue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        gradientPrimary: 'linear-gradient(135deg, #3E73F9 0%, #6B95FF 100%)',
        gradientYellow: 'linear-gradient(135deg, #FFD740 0%, #FFC100 100%)',
        gradientPink: 'linear-gradient(135deg, #FF6B9D 0%, #F06292 100%)',
        gradientSuccess: 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
    },

    // Typography - Rounded & friendly
    typography: {
        fontFamily: "'Nunito', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        sizes: {
            xs: 12,
            sm: 14,
            base: 16,
            lg: 22,      // Bigger
            xl: 36,      // Bigger
            xxl: 48,     // New
        },
        weights: {
            light: '300',
            regular: '400',
            medium: '600',    // Skip 500, use 600
            semibold: '700',  // Skip 600, use 700
            bold: '800',      // Bolder
        },
        lineHeights: {
            tight: 1.3,
            normal: 1.6,
            relaxed: 2,
        }
    },

    // Spacing - More generous
    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,      // Bigger
        xxl: 32,     // Bigger
    },

    // Border Radius - Much rounder!
    borderRadius: {
        xs: 8,
        sm: 16,      // Rounder
        md: 24,      // Rounder
        lg: 32,      // Rounder
        xl: 40,      // New
        full: 999,
    },

    // Device dimensions (iPhone 16 Pro Max)
    device: {
        width: 430,
        height: 932,
        statusBarHeight: 59,
        homeIndicatorHeight: 34,
    },

    // Shadows - NONE (clean & flat)
    shadows: {
        none: 'none',
        sm: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        yellow: 'none',
        pink: 'none',
        success: 'none',
        button: 'none',
    },

    // Animations - Bouncy & fun
    animations: {
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    }
}

export default theme
