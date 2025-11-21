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

// Units structure
export const units = [
    {
        id: 1,
        name: 'Unit 1',
        title: 'Basic Greetings',
        description: 'Learn how to say hello and goodbye',
        color: '#3E73F9',
        icon: '👋',
        lessons: [
            { id: 1, title: 'Hello & Goodbye', words: 5, xp: 10, locked: false },
            { id: 2, title: 'Thank You', words: 3, xp: 10, locked: false },
            { id: 3, title: 'Unit 1 Review', words: 8, xp: 15, locked: false, isReview: true },
        ],
        completed: false,
        progress: 0, // 0-100
    },
    {
        id: 2,
        name: 'Unit 2',
        title: 'Common Phrases',
        description: 'Everyday expressions',
        color: '#FFC100',
        icon: '💬',
        lessons: [
            { id: 4, title: 'Morning & Night', words: 4, xp: 10, locked: true },
            { id: 5, title: 'How are you?', words: 5, xp: 10, locked: true },
            { id: 6, title: 'Unit 2 Review', words: 9, xp: 15, locked: true, isReview: true },
        ],
        completed: false,
        progress: 0,
    },
    {
        id: 3,
        name: 'Unit 3',
        title: 'Numbers',
        description: 'Count from 1 to 100',
        color: '#FF6B9D',
        icon: '🔢',
        lessons: [
            { id: 7, title: '1-10', words: 10, xp: 10, locked: true },
            { id: 8, title: '11-20', words: 10, xp: 10, locked: true },
            { id: 9, title: 'Unit 3 Review', words: 20, xp: 15, locked: true, isReview: true },
        ],
        completed: false,
        progress: 0,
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
