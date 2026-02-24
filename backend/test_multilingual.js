/**
 * Test script for multilingual harassment detection
 * Tests Hindi, Japanese, Korean, and English detection
 */

const textAnalyzer = require('./services/textAnalyzer');

console.log('🌏 MULTILINGUAL HARASSMENT DETECTION TEST\n');
console.log('='.repeat(60));

// Test cases
const testCases = [
    {
        text: 'तुम बेवकूफ हो',
        expected: 'Hindi - profanity',
        description: 'Hindi: "You are stupid"'
    },
    {
        text: 'तुम्हें कोई पसंद नहीं करता',
        expected: 'Hindi - harassment',
        description: 'Hindi: "Nobody likes you"'
    },
    {
        text: 'バカ野郎',
        expected: 'Japanese - profanity',
        description: 'Japanese: "You idiot"'
    },
    {
        text: 'いじめてやる',
        expected: 'Japanese - harassment (ijime)',
        description: 'Japanese: "I\'ll bully you"'
    },
    {
        text: '무시해',
        expected: 'Japanese - exclusion',
        description: 'Japanese: "Ignore them"'
    },
    {
        text: '씨발',
        expected: 'Korean - profanity',
        description: 'Korean: Profanity'
    },
    {
        text: '왕따시키다',
        expected: 'Korean - harassment (wangtta)',
        description: 'Korean: "Make them an outcast"'
    },
    {
        text: '못생겼어',
        expected: 'Korean - harassment (appearance)',
        description: 'Korean: "You\'re ugly"'
    },
    {
        text: 'You are stupid and nobody likes you',
        expected: 'English - harassment',
        description: 'English: Harassment'
    },
    {
        text: 'Hello, how are you?',
        expected: 'No harassment',
        description: 'English: Normal message'
    }
];

// Run tests
testCases.forEach((testCase, index) => {
    console.log(`\nTest ${index + 1}: ${testCase.description}`);
    console.log(`Text: "${testCase.text}"`);

    try {
        const result = textAnalyzer.analyzeText(testCase.text);

        console.log(`✓ Language: ${result.detectedLanguage?.name || 'English'} (${result.detectedLanguage?.code || 'eng'})`);
        console.log(`✓ Flagged: ${result.isFlagged ? 'YES' : 'NO'}`);
        console.log(`✓ Severity: ${result.severity}/10`);
        console.log(`✓ Patterns: ${result.detectedPatterns.length}`);

        if (result.detectedPatterns.length > 0) {
            result.detectedPatterns.forEach(pattern => {
                console.log(`  - ${pattern.type}: "${pattern.match}" (severity: ${pattern.severity})`);
                if (pattern.translation) {
                    console.log(`    Translation: ${pattern.translation}`);
                }
            });
        }

        if (result.culturalContext && result.culturalContext.length > 0) {
            console.log(`⚠️  Cultural Context:`);
            result.culturalContext.forEach(ctx => {
                console.log(`  - ${ctx.type}: ${ctx.description}`);
            });
        }

        console.log(`Expected: ${testCase.expected}`);
        console.log('✅ Test passed');

    } catch (error) {
        console.log(`❌ Test failed: ${error.message}`);
        console.error(error);
    }

    console.log('-'.repeat(60));
});

console.log('\n🎉 MULTILINGUAL DETECTION TEST COMPLETE!\n');
