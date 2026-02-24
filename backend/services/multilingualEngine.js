/**
 * Multilingual NLP Engine
 * Routes text analysis to appropriate language-specific analyzers
 * Supports Hindi, Japanese, Korean, and English
 */

const fs = require('fs');
const path = require('path');
const languageDetector = require('./languageDetector');

class MultilingualEngine {
    constructor() {
        // Load all keyword databases
        this.keywords = {
            hindi: this.loadKeywords('hindi_keywords.json'),
            japanese: this.loadKeywords('japanese_keywords.json'),
            korean: this.loadKeywords('korean_keywords.json'),
            bengali: this.loadKeywords('bengali_keywords.json'),
            indonesian: this.loadKeywords('indonesian_keywords.json')
        };
    }

    /**
     * Load keyword database from file
     * @param {string} filename - Keyword file name
     * @returns {Object} Keyword database
     */
    loadKeywords(filename) {
        try {
            const filePath = path.join(__dirname, '../data/keywords', filename);
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error(`Error loading keywords from ${filename}:`, error);
            return null;
        }
    }

    /**
     * Analyze text in any supported language
     * @param {string} text - Text to analyze
     * @returns {Object} Analysis results
     */
    analyzeText(text) {
        // Detect language
        const langDetection = languageDetector.detectLanguage(text);

        // Route to appropriate analyzer
        let analysis;
        switch (langDetection.code) {
            case 'hin':
                analysis = this.analyzeHindi(text);
                break;
            case 'jpn':
                analysis = this.analyzeJapanese(text);
                break;
            case 'kor':
                analysis = this.analyzeKorean(text);
                break;
            case 'ben':
                analysis = this.analyzeBengali(text);
                break;
            case 'ind':
                analysis = this.analyzeIndonesian(text);
                break;
            case 'eng':
            default:
                // Will be handled by existing English analyzer
                analysis = {
                    detectedPatterns: [],
                    maxSeverity: 0,
                    culturalContext: null,
                    useEnglishAnalyzer: true
                };
                break;
        }

        // Add language detection info to analysis
        return {
            ...analysis,
            detectedLanguage: langDetection,
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Analyze Hindi text
     * @param {string} text - Hindi text to analyze
     * @returns {Object} Analysis results
     */
    analyzeHindi(text) {
        const keywords = this.keywords.hindi;
        if (!keywords) {
            return this.createEmptyAnalysis('Hindi keywords not loaded');
        }

        const lowerText = text.toLowerCase();
        const detectedPatterns = [];
        let maxSeverity = 0;
        const culturalFlags = [];

        // Check profanity
        keywords.profanity.forEach(item => {
            if (lowerText.includes(item.word.toLowerCase()) ||
                lowerText.includes(item.romanization.toLowerCase())) {
                detectedPatterns.push({
                    type: 'profanity',
                    match: item.word,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check threats
        keywords.threats.forEach(item => {
            if (lowerText.includes(item.pattern.toLowerCase()) ||
                lowerText.includes(item.romanization.toLowerCase())) {
                detectedPatterns.push({
                    type: 'threat',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check harassment
        keywords.harassment.forEach(item => {
            if (lowerText.includes(item.pattern.toLowerCase()) ||
                lowerText.includes(item.romanization.toLowerCase())) {
                detectedPatterns.push({
                    type: 'harassment',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);

                // Check for cultural context
                if (item.severity >= 9) {
                    this.checkHindiCulturalContext(item, culturalFlags);
                }
            }
        });

        // Check cyberbullying
        keywords.cyberbullying.forEach(item => {
            if (lowerText.includes(item.pattern.toLowerCase()) ||
                lowerText.includes(item.romanization.toLowerCase())) {
                detectedPatterns.push({
                    type: 'cyberbullying',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check exclusion
        keywords.exclusion.forEach(item => {
            if (lowerText.includes(item.pattern.toLowerCase()) ||
                lowerText.includes(item.romanization.toLowerCase())) {
                detectedPatterns.push({
                    type: 'exclusion',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        return {
            detectedPatterns,
            maxSeverity,
            culturalContext: culturalFlags.length > 0 ? culturalFlags : null,
            language: 'Hindi',
            languageCode: 'hin'
        };
    }

    /**
     * Analyze Japanese text
     * @param {string} text - Japanese text to analyze
     * @returns {Object} Analysis results
     */
    analyzeJapanese(text) {
        const keywords = this.keywords.japanese;
        if (!keywords) {
            return this.createEmptyAnalysis('Japanese keywords not loaded');
        }

        const detectedPatterns = [];
        let maxSeverity = 0;
        const culturalFlags = [];

        // Check profanity
        keywords.profanity.forEach(item => {
            if (text.includes(item.word)) {
                detectedPatterns.push({
                    type: 'profanity',
                    match: item.word,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check threats
        keywords.threats.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'threat',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check harassment (including ijime patterns)
        keywords.harassment.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'harassment',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);

                // Check for ijime-specific patterns
                if (item.severity >= 8) {
                    this.checkJapaneseCulturalContext(item, culturalFlags);
                }
            }
        });

        // Check cyberbullying
        keywords.cyberbullying.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'cyberbullying',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check exclusion
        keywords.exclusion.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'exclusion',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        return {
            detectedPatterns,
            maxSeverity,
            culturalContext: culturalFlags.length > 0 ? culturalFlags : null,
            language: 'Japanese',
            languageCode: 'jpn'
        };
    }

    /**
     * Analyze Korean text
     * @param {string} text - Korean text to analyze
     * @returns {Object} Analysis results
     */
    analyzeKorean(text) {
        const keywords = this.keywords.korean;
        if (!keywords) {
            return this.createEmptyAnalysis('Korean keywords not loaded');
        }

        const detectedPatterns = [];
        let maxSeverity = 0;
        const culturalFlags = [];

        // Check profanity
        keywords.profanity.forEach(item => {
            if (text.includes(item.word)) {
                detectedPatterns.push({
                    type: 'profanity',
                    match: item.word,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check threats
        keywords.threats.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'threat',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check harassment (including wangtta patterns)
        keywords.harassment.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'harassment',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);

                // Check for wangtta-specific patterns
                if (item.severity >= 8) {
                    this.checkKoreanCulturalContext(item, culturalFlags);
                }
            }
        });

        // Check cyberbullying
        keywords.cyberbullying.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'cyberbullying',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check exclusion
        keywords.exclusion.forEach(item => {
            if (text.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'exclusion',
                    match: item.pattern,
                    romanization: item.romanization,
                    severity: item.severity,
                    translation: item.translation
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        return {
            detectedPatterns,
            maxSeverity,
            culturalContext: culturalFlags.length > 0 ? culturalFlags : null,
            language: 'Korean',
            languageCode: 'kor'
        };
    }

    /**
     * Analyze Bengali text
     * @param {string} text - Bengali text to analyze
     * @returns {Object} Analysis results
     */
    analyzeBengali(text) {
        return this.analyzeGenericLanguage(text, 'bengali', 'Bengali', 'ben');
    }

    /**
     * Analyze Indonesian text
     * @param {string} text - Indonesian text to analyze
     * @returns {Object} Analysis results
     */
    analyzeIndonesian(text) {
        return this.analyzeGenericLanguage(text, 'indonesian', 'Indonesian', 'ind');
    }

    /**
     * Generic analyzer for languages with similar structure
     * @param {string} text - Text to analyze
     * @param {string} keywordKey - Key in this.keywords object
     * @param {string} languageName - Full language name
     * @param {string} languageCode - ISO language code
     * @returns {Object} Analysis results
     */
    analyzeGenericLanguage(text, keywordKey, languageName, languageCode) {
        const keywords = this.keywords[keywordKey];
        if (!keywords) {
            return this.createEmptyAnalysis(`${languageName} keywords not loaded`);
        }

        const lowerText = text.toLowerCase();
        const detectedPatterns = [];
        let maxSeverity = 0;
        const culturalFlags = [];

        // Check all categories
        ['profanity', 'threats', 'harassment', 'cyberbullying', 'exclusion'].forEach(category => {
            if (keywords[category]) {
                keywords[category].forEach(item => {
                    const matchField = item.word || item.pattern;
                    const romanization = item.romanization || '';

                    if (lowerText.includes(matchField.toLowerCase()) ||
                        (romanization && lowerText.includes(romanization.toLowerCase()))) {
                        detectedPatterns.push({
                            type: category,
                            match: matchField,
                            romanization: romanization,
                            severity: item.severity,
                            translation: item.translation
                        });
                        maxSeverity = Math.max(maxSeverity, item.severity);

                        // Check for cultural context
                        if (item.severity >= 9) {
                            this.checkGenericCulturalContext(item, culturalFlags, languageCode);
                        }
                    }
                });
            }
        });

        return {
            detectedPatterns,
            maxSeverity,
            culturalContext: culturalFlags.length > 0 ? culturalFlags : null,
            language: languageName,
            languageCode: languageCode
        };
    }

    /**
     * Check for generic cultural context
     * @param {Object} item - Detected item
     * @param {Array} culturalFlags - Array to store cultural flags
     * @param {string} languageCode - Language code
     */
    checkGenericCulturalContext(item, culturalFlags, languageCode) {
        // Bengali/Hindi - caste and religious sensitivity
        if (languageCode === 'ben' || languageCode === 'hin') {
            const casteKeywords = ['জাত', 'nichu jat', 'অস্পৃশ্য', 'जाति', 'अछूत'];
            const religiousKeywords = ['ধর্ম', 'হিন্দু', 'মুসলিম', 'धर्म', 'मुसलमान'];

            const matchField = item.word || item.pattern || '';

            if (casteKeywords.some(kw => matchField.includes(kw))) {
                culturalFlags.push({
                    type: 'casteDiscrimination',
                    severity: 10,
                    description: 'Caste-based discrimination - illegal and extremely serious'
                });
            }

            if (religiousKeywords.some(kw => matchField.includes(kw))) {
                culturalFlags.push({
                    type: 'religiousInsults',
                    severity: 9,
                    description: 'Religious insults - highly sensitive'
                });
            }
        }

        // Indonesian - religious sensitivity
        if (languageCode === 'ind') {
            const religiousKeywords = ['kafir', 'murtad', 'babi'];
            const matchField = item.word || item.pattern || '';

            if (religiousKeywords.some(kw => matchField.toLowerCase().includes(kw.toLowerCase()))) {
                culturalFlags.push({
                    type: 'religiousInsults',
                    severity: 10,
                    description: 'Religious insults - extremely serious in Muslim-majority Indonesia'
                });
            }
        }
    }

    /**
     * Check for Hindi cultural context
     * @param {Object} item - Detected item
     * @param {Array} culturalFlags - Array to store cultural flags
     */
    checkHindiCulturalContext(item, culturalFlags) {
        const culturalKeywords = {
            casteDiscrimination: ['जाति', 'नीची जाति', 'अछूत', 'चमार', 'भंगी', 'शूद्र'],
            religiousInsults: ['धर्म', 'मुसलमान', 'हिंदू', 'ईसाई', 'धर्म बदल'],
            colorism: ['काला', 'काली', 'गोरा', 'गोरी'],
            lgbtqSlurs: ['हिजड़ा', 'छक्का', 'चक्का']
        };

        for (const [context, keywords] of Object.entries(culturalKeywords)) {
            if (keywords.some(kw => item.pattern && item.pattern.includes(kw))) {
                culturalFlags.push({
                    type: context,
                    severity: 10,
                    description: this.getCulturalDescription('hindi', context)
                });
            }
        }
    }

    /**
     * Check for Japanese cultural context
     * @param {Object} item - Detected item
     * @param {Array} culturalFlags - Array to store cultural flags
     */
    checkJapaneseCulturalContext(item, culturalFlags) {
        const ijimeKeywords = ['いじめ', '無視', 'シカト', '仲間外れ', 'ハブる'];
        const exclusionKeywords = ['無視', 'シカト', '孤立', '空気'];

        if (ijimeKeywords.some(kw => item.pattern && item.pattern.includes(kw))) {
            culturalFlags.push({
                type: 'ijime',
                severity: 9,
                description: 'Ijime (systematic bullying) - extremely serious in Japan with high suicide rates'
            });
        }

        if (exclusionKeywords.some(kw => item.pattern && item.pattern.includes(kw))) {
            culturalFlags.push({
                type: 'socialExclusion',
                severity: 8,
                description: 'Social exclusion - particularly harmful in collectivist Japanese culture'
            });
        }
    }

    /**
     * Check for Korean cultural context
     * @param {Object} item - Detected item
     * @param {Array} culturalFlags - Array to store cultural flags
     */
    checkKoreanCulturalContext(item, culturalFlags) {
        const wangttaKeywords = ['왕따', '은따', '따돌림'];
        const appearanceKeywords = ['못생겼어', '뚱뚱해', '외모', '외모지상주의'];
        const akpeulKeywords = ['악플', '악성댓글', '신상털기'];

        if (wangttaKeywords.some(kw => item.pattern && item.pattern.includes(kw))) {
            culturalFlags.push({
                type: 'wangtta',
                severity: 9,
                description: 'Wangtta (systematic ostracism) - extremely serious in Korea'
            });
        }

        if (appearanceKeywords.some(kw => item.pattern && item.pattern.includes(kw))) {
            culturalFlags.push({
                type: 'appearanceBullying',
                severity: 8,
                description: 'Appearance-based bullying - prevalent due to beauty standards pressure'
            });
        }

        if (akpeulKeywords.some(kw => item.pattern && item.pattern.includes(kw))) {
            culturalFlags.push({
                type: 'onlineMobBehavior',
                severity: 9,
                description: 'Malicious online comments and doxxing - serious issue in Korea'
            });
        }
    }

    /**
     * Get cultural context description
     * @param {string} language - Language code
     * @param {string} context - Cultural context type
     * @returns {string} Description
     */
    getCulturalDescription(language, context) {
        const descriptions = {
            hindi: {
                casteDiscrimination: 'Caste-based discrimination - illegal in India and extremely serious',
                religiousInsults: 'Religious insults - highly sensitive in multi-religious India',
                colorism: 'Skin color discrimination - prevalent and harmful',
                lgbtqSlurs: 'LGBTQ+ slurs - deeply offensive'
            }
        };

        return descriptions[language]?.[context] || 'Cultural sensitivity issue';
    }

    /**
     * Create empty analysis result
     * @param {string} message - Error or info message
     * @returns {Object} Empty analysis
     */
    createEmptyAnalysis(message) {
        return {
            detectedPatterns: [],
            maxSeverity: 0,
            culturalContext: null,
            error: message
        };
    }

    /**
     * Get supported languages
     * @returns {Array} List of supported languages
     */
    getSupportedLanguages() {
        return [
            { code: 'eng', name: 'English', region: 'Global' },
            { code: 'hin', name: 'Hindi', region: 'India' },
            { code: 'jpn', name: 'Japanese', region: 'Japan' },
            { code: 'kor', name: 'Korean', region: 'Korea' }
        ];
    }
}

module.exports = new MultilingualEngine();
