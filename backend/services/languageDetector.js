/**
 * Language Detection Service
 * Detects the language of text using franc library
 * Supports 170+ languages with focus on Asian languages
 */

const franc = require('franc');

class LanguageDetector {
    constructor() {
        // Language code mapping to full names
        this.languageMap = {
            'eng': { name: 'English', region: 'Global' },
            'hin': { name: 'Hindi', region: 'India' },
            'ben': { name: 'Bengali', region: 'India/Bangladesh' },
            'tam': { name: 'Tamil', region: 'India/Sri Lanka' },
            'tel': { name: 'Telugu', region: 'India' },
            'mar': { name: 'Marathi', region: 'India' },
            'urd': { name: 'Urdu', region: 'Pakistan/India' },
            'jpn': { name: 'Japanese', region: 'Japan' },
            'kor': { name: 'Korean', region: 'Korea' },
            'cmn': { name: 'Mandarin Chinese', region: 'China' },
            'tha': { name: 'Thai', region: 'Thailand' },
            'ind': { name: 'Indonesian', region: 'Indonesia' },
            'tgl': { name: 'Tagalog', region: 'Philippines' },
            'vie': { name: 'Vietnamese', region: 'Vietnam' },
            'msa': { name: 'Malay', region: 'Malaysia' },
            'sin': { name: 'Sinhala', region: 'Sri Lanka' },
            'nep': { name: 'Nepali', region: 'Nepal' },
            'mya': { name: 'Burmese', region: 'Myanmar' }
        };

        // Supported languages for harassment detection
        this.supportedLanguages = ['eng', 'hin', 'jpn', 'kor'];
    }

    /**
     * Detect language of text
     * @param {string} text - Text to analyze
     * @returns {Object} Detection result with language code, name, confidence
     */
    detectLanguage(text) {
        if (!text || text.trim().length === 0) {
            return {
                code: 'und',
                name: 'Undetermined',
                region: 'Unknown',
                confidence: 0,
                isSupported: false,
                message: 'Empty text provided'
            };
        }

        // Franc requires at least 10 characters for reliable detection
        if (text.trim().length < 10) {
            return {
                code: 'eng',
                name: 'English',
                region: 'Global',
                confidence: 0.5,
                isSupported: true,
                message: 'Text too short, defaulting to English'
            };
        }

        try {
            // Detect language using franc
            const langCode = franc(text, { minLength: 10 });

            // Check if language is undetermined
            if (langCode === 'und') {
                return {
                    code: 'und',
                    name: 'Undetermined',
                    region: 'Unknown',
                    confidence: 0,
                    isSupported: false,
                    message: 'Could not determine language'
                };
            }

            // Get language info
            const langInfo = this.languageMap[langCode] || {
                name: langCode,
                region: 'Unknown'
            };

            // Calculate confidence based on text length
            const confidence = this.calculateConfidence(text, langCode);

            // Check if language is supported for harassment detection
            const isSupported = this.supportedLanguages.includes(langCode);

            return {
                code: langCode,
                name: langInfo.name,
                region: langInfo.region,
                confidence: confidence,
                isSupported: isSupported,
                message: isSupported
                    ? `Detected ${langInfo.name} - Full harassment detection available`
                    : `Detected ${langInfo.name} - Limited to English patterns`
            };
        } catch (error) {
            console.error('Language detection error:', error);
            return {
                code: 'eng',
                name: 'English',
                region: 'Global',
                confidence: 0.5,
                isSupported: true,
                message: 'Detection failed, defaulting to English',
                error: error.message
            };
        }
    }

    /**
     * Calculate confidence score for language detection
     * @param {string} text - Input text
     * @param {string} langCode - Detected language code
     * @returns {number} Confidence score (0-1)
     */
    calculateConfidence(text, langCode) {
        const length = text.trim().length;

        // Base confidence on text length
        let confidence = 0.5;

        if (length >= 100) confidence = 0.95;
        else if (length >= 50) confidence = 0.85;
        else if (length >= 30) confidence = 0.75;
        else if (length >= 20) confidence = 0.65;

        return confidence;
    }

    /**
     * Detect multiple languages in code-mixed text
     * @param {string} text - Text to analyze
     * @returns {Array} Array of detected languages
     */
    detectMultipleLanguages(text) {
        // Split text into sentences
        const sentences = text.split(/[.!?।।।]/);
        const detectedLanguages = new Set();

        sentences.forEach(sentence => {
            if (sentence.trim().length >= 10) {
                const result = this.detectLanguage(sentence);
                if (result.code !== 'und') {
                    detectedLanguages.add(result.code);
                }
            }
        });

        return Array.from(detectedLanguages).map(code => ({
            code,
            ...this.languageMap[code]
        }));
    }

    /**
     * Check if language is supported for harassment detection
     * @param {string} langCode - Language code
     * @returns {boolean} True if supported
     */
    isLanguageSupported(langCode) {
        return this.supportedLanguages.includes(langCode);
    }

    /**
     * Get list of all supported languages
     * @returns {Array} Array of supported language objects
     */
    getSupportedLanguages() {
        return this.supportedLanguages.map(code => ({
            code,
            name: this.languageMap[code].name,
            region: this.languageMap[code].region
        }));
    }

    /**
     * Detect script type (useful for Asian languages)
     * @param {string} text - Text to analyze
     * @returns {Object} Script information
     */
    detectScript(text) {
        const scripts = {
            devanagari: /[\u0900-\u097F]/,
            bengali: /[\u0980-\u09FF]/,
            tamil: /[\u0B80-\u0BFF]/,
            telugu: /[\u0C00-\u0C7F]/,
            japanese: /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/,
            korean: /[\uAC00-\uD7AF\u1100-\u11FF]/,
            chinese: /[\u4E00-\u9FFF]/,
            thai: /[\u0E00-\u0E7F]/,
            arabic: /[\u0600-\u06FF]/,
            latin: /[A-Za-z]/
        };

        const detected = [];
        for (const [script, regex] of Object.entries(scripts)) {
            if (regex.test(text)) {
                detected.push(script);
            }
        }

        return {
            scripts: detected,
            primary: detected[0] || 'unknown',
            isMixed: detected.length > 1
        };
    }
}

module.exports = new LanguageDetector();
