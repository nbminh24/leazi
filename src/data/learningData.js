// Leazi Learning Data - Duolingo Style

// Question Types
export const QUESTION_TYPES = {
    TRANSLATE: 'translate',
    LISTENING: 'listening',
    MATCHING: 'matching',
    FILL_BLANK: 'fill_blank',
    SPEAKING: 'speaking',
    ARRANGE: 'arrange',
    TYPE_ANSWER: 'type_answer',
}

// Sample vocabulary database
export const vocabulary = [
    // Unit 1 - Greetings
    { id: 1, english: 'Hello', vietnamese: 'Xin chào', phonetic: '[həˈləʊ]', audio: 'hello.mp3', unit: 1 },
    { id: 2, english: 'Goodbye', vietnamese: 'Tạm biệt', phonetic: '[ɡʊdˈbaɪ]', audio: 'goodbye.mp3', unit: 1 },
    { id: 3, english: 'Thank you', vietnamese: 'Cảm ơn', phonetic: '[θæŋk juː]', audio: 'thankyou.mp3', unit: 1 },
    { id: 4, english: 'Please', vietnamese: 'Làm ơn', phonetic: '[pliːz]', audio: 'please.mp3', unit: 1 },
    { id: 5, english: 'Sorry', vietnamese: 'Xin lỗi', phonetic: '[ˈsɒri]', audio: 'sorry.mp3', unit: 1 },

    // Unit 2 - Common Phrases
    { id: 6, english: 'Good morning', vietnamese: 'Chào buổi sáng', phonetic: '[ɡʊd ˈmɔːnɪŋ]', audio: 'goodmorning.mp3', unit: 2 },
    { id: 7, english: 'Good night', vietnamese: 'Chúc ngủ ngon', phonetic: '[ɡʊd naɪt]', audio: 'goodnight.mp3', unit: 2 },
    { id: 8, english: 'How are you?', vietnamese: 'Bạn khỏe không?', phonetic: '[haʊ ɑː juː]', audio: 'howareyou.mp3', unit: 2 },
    { id: 9, english: 'I am fine', vietnamese: 'Tôi khỏe', phonetic: '[aɪ æm faɪn]', audio: 'iamfine.mp3', unit: 2 },
    { id: 10, english: 'See you later', vietnamese: 'Hẹn gặp lại', phonetic: '[siː juː ˈleɪtə]', audio: 'seeyoulater.mp3', unit: 2 },
]

// Units structure - 20 units for conquest timeline
export const units = [
    {
        id: 1,
        name: 'Unit 1',
        title: 'Basic Greetings',
        description: 'Learn how to say hello and goodbye',
        color: '#3B82F6',
        icon: '👋',
        lessons: [
            { id: 1, title: 'Hello & Goodbye', words: 5, xp: 10, locked: false },
            { id: 2, title: 'Thank You', words: 3, xp: 10, locked: false },
            { id: 3, title: 'Unit 1 Review', words: 8, xp: 15, locked: false, isReview: true },
        ],
        completedDate: 'Nov 15',
    },
    {
        id: 2,
        name: 'Unit 2',
        title: 'Common Phrases',
        description: 'Everyday expressions',
        color: '#10B981',
        icon: '💬',
        lessons: [
            { id: 4, title: 'Morning & Night', words: 4, xp: 10, locked: false },
            { id: 5, title: 'How are you?', words: 5, xp: 10, locked: false },
            { id: 6, title: 'Unit 2 Review', words: 9, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 3,
        name: 'Unit 3',
        title: 'Numbers',
        description: 'Count from 1 to 100',
        color: '#8B5CF6',
        icon: '🔢',
        lessons: [
            { id: 7, title: '1-10', words: 10, xp: 10, locked: true },
            { id: 8, title: '11-20', words: 10, xp: 10, locked: true },
            { id: 9, title: 'Unit 3 Review', words: 20, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 4,
        name: 'Unit 4',
        title: 'Food & Drink',
        description: 'Order food and drinks',
        color: '#F59E0B',
        icon: '🍕',
        lessons: [
            { id: 10, title: 'At Restaurant', words: 8, xp: 10, locked: true },
            { id: 11, title: 'Fruits', words: 6, xp: 10, locked: true },
            { id: 12, title: 'Unit 4 Review', words: 14, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 5,
        name: 'Unit 5',
        title: 'Family',
        description: 'Talk about family members',
        color: '#EC4899',
        icon: '👨‍👩‍👧‍👦',
        lessons: [
            { id: 13, title: 'Parents', words: 5, xp: 10, locked: true },
            { id: 14, title: 'Siblings', words: 5, xp: 10, locked: true },
            { id: 15, title: 'Unit 5 Review', words: 10, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 6,
        name: 'Unit 6',
        title: 'Shopping',
        description: 'Buy things at stores',
        color: '#06B6D4',
        icon: '🛒',
        lessons: [
            { id: 16, title: 'Clothes', words: 7, xp: 10, locked: true },
            { id: 17, title: 'Prices', words: 6, xp: 10, locked: true },
            { id: 18, title: 'Unit 6 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 7,
        name: 'Unit 7',
        title: 'Travel',
        description: 'Navigate around the city',
        color: '#14B8A6',
        icon: '✈️',
        lessons: [
            { id: 19, title: 'Directions', words: 8, xp: 10, locked: true },
            { id: 20, title: 'Transportation', words: 7, xp: 10, locked: true },
            { id: 21, title: 'Unit 7 Review', words: 15, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 8,
        name: 'Unit 8',
        title: 'Time & Date',
        description: 'Tell time and dates',
        color: '#6366F1',
        icon: '🕐',
        lessons: [
            { id: 22, title: 'Clock', words: 6, xp: 10, locked: true },
            { id: 23, title: 'Calendar', words: 7, xp: 10, locked: true },
            { id: 24, title: 'Unit 8 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 9,
        name: 'Unit 9',
        title: 'Weather',
        description: 'Describe the weather',
        color: '#0EA5E9',
        icon: '🌤️',
        lessons: [
            { id: 25, title: 'Seasons', words: 5, xp: 10, locked: true },
            { id: 26, title: 'Conditions', words: 8, xp: 10, locked: true },
            { id: 27, title: 'Unit 9 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 10,
        name: 'Unit 10',
        title: 'Hobbies',
        description: 'Talk about activities you like',
        color: '#F43F5E',
        icon: '🎨',
        lessons: [
            { id: 28, title: 'Sports', words: 7, xp: 10, locked: true },
            { id: 29, title: 'Music', words: 6, xp: 10, locked: true },
            { id: 30, title: 'Unit 10 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 11,
        name: 'Unit 11',
        title: 'Work',
        description: 'Workplace vocabulary',
        color: '#84CC16',
        icon: '💼',
        lessons: [
            { id: 31, title: 'Jobs', words: 8, xp: 10, locked: true },
            { id: 32, title: 'Office', words: 7, xp: 10, locked: true },
            { id: 33, title: 'Unit 11 Review', words: 15, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 12,
        name: 'Unit 12',
        title: 'Health',
        description: 'Medical and health topics',
        color: '#EF4444',
        icon: '🏥',
        lessons: [
            { id: 34, title: 'Body Parts', words: 9, xp: 10, locked: true },
            { id: 35, title: 'Symptoms', words: 8, xp: 10, locked: true },
            { id: 36, title: 'Unit 12 Review', words: 17, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 13,
        name: 'Unit 13',
        title: 'Education',
        description: 'School and learning',
        color: '#A855F7',
        icon: '📚',
        lessons: [
            { id: 37, title: 'Subjects', words: 7, xp: 10, locked: true },
            { id: 38, title: 'Classroom', words: 6, xp: 10, locked: true },
            { id: 39, title: 'Unit 13 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 14,
        name: 'Unit 14',
        title: 'Animals',
        description: 'Wild and domestic animals',
        color: '#22C55E',
        icon: '🐾',
        lessons: [
            { id: 40, title: 'Pets', words: 6, xp: 10, locked: true },
            { id: 41, title: 'Wildlife', words: 8, xp: 10, locked: true },
            { id: 42, title: 'Unit 14 Review', words: 14, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 15,
        name: 'Unit 15',
        title: 'Technology',
        description: 'Modern devices and internet',
        color: '#3B82F6',
        icon: '💻',
        lessons: [
            { id: 43, title: 'Devices', words: 7, xp: 10, locked: true },
            { id: 44, title: 'Internet', words: 8, xp: 10, locked: true },
            { id: 45, title: 'Unit 15 Review', words: 15, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 16,
        name: 'Unit 16',
        title: 'Emotions',
        description: 'Express how you feel',
        color: '#F59E0B',
        icon: '😊',
        lessons: [
            { id: 46, title: 'Happy & Sad', words: 6, xp: 10, locked: true },
            { id: 47, title: 'Angry & Calm', words: 7, xp: 10, locked: true },
            { id: 48, title: 'Unit 16 Review', words: 13, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 17,
        name: 'Unit 17',
        title: 'Home',
        description: 'Rooms and furniture',
        color: '#8B5CF6',
        icon: '🏠',
        lessons: [
            { id: 49, title: 'Rooms', words: 6, xp: 10, locked: true },
            { id: 50, title: 'Furniture', words: 8, xp: 10, locked: true },
            { id: 51, title: 'Unit 17 Review', words: 14, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 18,
        name: 'Unit 18',
        title: 'Nature',
        description: 'Environment and landscapes',
        color: '#10B981',
        icon: '🌳',
        lessons: [
            { id: 52, title: 'Trees & Plants', words: 7, xp: 10, locked: true },
            { id: 53, title: 'Landscapes', words: 8, xp: 10, locked: true },
            { id: 54, title: 'Unit 18 Review', words: 15, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 19,
        name: 'Unit 19',
        title: 'Culture',
        description: 'Traditions and festivals',
        color: '#EC4899',
        icon: '🎭',
        lessons: [
            { id: 55, title: 'Festivals', words: 9, xp: 10, locked: true },
            { id: 56, title: 'Traditions', words: 8, xp: 10, locked: true },
            { id: 57, title: 'Unit 19 Review', words: 17, xp: 15, locked: true, isReview: true },
        ],
    },
    {
        id: 20,
        name: 'Unit 20',
        title: 'Advanced Grammar',
        description: 'Master complex sentences',
        color: '#6366F1',
        icon: '📖',
        lessons: [
            { id: 58, title: 'Conditionals', words: 10, xp: 15, locked: true },
            { id: 59, title: 'Past Tense', words: 10, xp: 15, locked: true },
            { id: 60, title: 'Unit 20 Review', words: 20, xp: 20, locked: true, isReview: true },
        ],
    },
]

// Generate questions for a lesson
export function generateQuestions(lessonId) {
    const questions = []
    const lesson = units.flatMap(u => u.lessons).find(l => l.id === lessonId)
    if (!lesson) return questions

    // Get vocabulary for this lesson's unit
    const unitId = units.find(u => u.lessons.some(l => l.id === lessonId))?.id
    const words = vocabulary.filter(v => v.unit === unitId).slice(0, 5)

    // Generate different question types
    words.forEach((word, index) => {
        // Translate question
        if (index % 3 === 0) {
            questions.push({
                id: `q${lessonId}_${index}_1`,
                type: QUESTION_TYPES.TRANSLATE,
                question: 'Select the correct translation',
                word: word.english,
                phonetic: word.phonetic,
                correctAnswer: word.vietnamese,
                options: [
                    word.vietnamese,
                    vocabulary[(word.id + 1) % vocabulary.length].vietnamese,
                    vocabulary[(word.id + 2) % vocabulary.length].vietnamese,
                    vocabulary[(word.id + 3) % vocabulary.length].vietnamese,
                ].sort(() => Math.random() - 0.5),
            })
        }

        // Listening question
        if (index % 3 === 1) {
            questions.push({
                id: `q${lessonId}_${index}_2`,
                type: QUESTION_TYPES.LISTENING,
                question: 'What do you hear?',
                audio: word.audio,
                correctAnswer: word.english,
                options: [
                    word.english,
                    vocabulary[(word.id + 1) % vocabulary.length].english,
                    vocabulary[(word.id + 2) % vocabulary.length].english,
                    vocabulary[(word.id + 3) % vocabulary.length].english,
                ].sort(() => Math.random() - 0.5),
            })
        }

        // Fill in the blank
        if (index % 3 === 2) {
            questions.push({
                id: `q${lessonId}_${index}_3`,
                type: QUESTION_TYPES.FILL_BLANK,
                question: 'Complete the translation',
                sentence: `"${word.english}" means`,
                correctAnswer: word.vietnamese,
                options: [
                    word.vietnamese,
                    vocabulary[(word.id + 1) % vocabulary.length].vietnamese,
                    vocabulary[(word.id + 2) % vocabulary.length].vietnamese,
                ].sort(() => Math.random() - 0.5),
            })
        }
    })

    // Add matching question
    questions.push({
        id: `q${lessonId}_matching`,
        type: QUESTION_TYPES.MATCHING,
        question: 'Match the pairs',
        pairs: words.slice(0, 4).map(w => ({
            english: w.english,
            vietnamese: w.vietnamese,
        })),
    })

    return questions.sort(() => Math.random() - 0.5) // Shuffle
}

export default {
    vocabulary,
    units,
    generateQuestions,
    QUESTION_TYPES,
}
