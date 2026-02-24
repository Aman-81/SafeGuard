const compromise = require('compromise');
const fs = require('fs');
const path = require('path');
const multilingualEngine = require('./multilingualEngine');

class TextAnalyzer {
    constructor() {
        // Load keyword database (English)
        const keywordsPath = path.join(__dirname, '../data/keywords.json');
        this.keywords = JSON.parse(fs.readFileSync(keywordsPath, 'utf8'));
    }

    /**
     * Analyze text message for harassment, threats, and cyberbullying
     * NOW WITH MULTILINGUAL SUPPORT (Hindi, Japanese, Korean, English)
     * @param {string} text - The message text to analyze
     * @returns {Object} Analysis results with severity, patterns, and sentiment
     */
    analyzeText(text) {
        // STEP 1: Detect language and analyze with multilingual engine
        const multilingualAnalysis = multilingualEngine.analyzeText(text);

        // STEP 2: If non-English language detected and supported, use multilingual results
        if (multilingualAnalysis.detectedLanguage &&
            multilingualAnalysis.detectedLanguage.isSupported &&
            multilingualAnalysis.detectedLanguage.code !== 'eng') {

            // Use multilingual analysis results
            const detectedPatterns = multilingualAnalysis.detectedPatterns || [];
            const maxSeverity = multilingualAnalysis.maxSeverity || 0;

            // Perform sentiment analysis
            const doc = compromise(text);
            const sentiment = this.analyzeSentiment(doc);

            // Calculate confidence
            const confidence = this.calculateConfidence(detectedPatterns, sentiment);

            return {
                isFlagged: detectedPatterns.length > 0,
                severity: maxSeverity,
                detectedPatterns,
                sentiment,
                confidence,
                shouldAlert: maxSeverity >= 5,
                incidentType: this.determineIncidentType(detectedPatterns),
                // Multilingual specific fields
                detectedLanguage: multilingualAnalysis.detectedLanguage,
                culturalContext: multilingualAnalysis.culturalContext,
                isMultilingual: true
            };
        }

        // STEP 3: Fall back to English analysis for English or unsupported languages
        const lowerText = text.toLowerCase();
        const detectedPatterns = [];
        let maxSeverity = 0;

        // Check profanity
        this.keywords.profanity.forEach(item => {
            if (lowerText.includes(item.word)) {
                detectedPatterns.push({
                    type: 'profanity',
                    match: item.word,
                    severity: item.severity
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check threats
        this.keywords.threats.forEach(item => {
            if (lowerText.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'threat',
                    match: item.pattern,
                    severity: item.severity
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check harassment patterns
        this.keywords.harassment.forEach(item => {
            if (lowerText.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'harassment',
                    match: item.pattern,
                    severity: item.severity
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check cyberbullying patterns
        this.keywords.cyberbullying.forEach(item => {
            if (lowerText.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'cyberbullying',
                    match: item.pattern,
                    severity: item.severity
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Check exclusion patterns
        this.keywords.exclusion.forEach(item => {
            if (lowerText.includes(item.pattern)) {
                detectedPatterns.push({
                    type: 'exclusion',
                    match: item.pattern,
                    severity: item.severity
                });
                maxSeverity = Math.max(maxSeverity, item.severity);
            }
        });

        // Perform sentiment analysis using compromise
        const doc = compromise(text);
        const sentiment = this.analyzeSentiment(doc);

        // Calculate confidence level
        const confidence = this.calculateConfidence(detectedPatterns, sentiment);

        // Determine if this should trigger an alert (severity >= 5)
        const shouldAlert = maxSeverity >= 5;

        return {
            isFlagged: detectedPatterns.length > 0,
            severity: maxSeverity,
            detectedPatterns,
            sentiment,
            confidence,
            shouldAlert,
            incidentType: this.determineIncidentType(detectedPatterns)
        };
    }

    /**
     * Analyze sentiment of the text
     * @param {Object} doc - Compromise document object
     * @returns {Object} Sentiment analysis
     */
    analyzeSentiment(doc) {
        // Simple sentiment analysis
        const negativeWords = doc.match('#Negative').length;
        const positiveWords = doc.match('#Positive').length;
        const totalWords = doc.terms().length;

        const score = totalWords > 0
            ? (positiveWords - negativeWords) / totalWords
            : 0;

        return {
            score: score,
            label: score < -0.2 ? 'negative' : score > 0.2 ? 'positive' : 'neutral',
            negativeWords,
            positiveWords
        };
    }

    /**
     * Calculate confidence level of the detection
     * @param {Array} patterns - Detected patterns
     * @param {Object} sentiment - Sentiment analysis
     * @returns {number} Confidence score (0-1)
     */
    calculateConfidence(patterns, sentiment) {
        if (patterns.length === 0) return 0;

        let confidence = 0.5; // Base confidence

        // Increase confidence with multiple pattern matches
        confidence += Math.min(patterns.length * 0.1, 0.3);

        // Increase confidence if sentiment is negative
        if (sentiment.label === 'negative') {
            confidence += 0.2;
        }

        // Increase confidence for high-severity patterns
        const hasHighSeverity = patterns.some(p => p.severity >= 8);
        if (hasHighSeverity) {
            confidence += 0.2;
        }

        return Math.min(confidence, 1.0);
    }

    /**
     * Determine the primary incident type
     * @param {Array} patterns - Detected patterns
     * @returns {string} Incident type
     */
    determineIncidentType(patterns) {
        if (patterns.length === 0) return 'none';

        // Find the highest severity pattern type
        const sortedPatterns = patterns.sort((a, b) => b.severity - a.severity);
        return sortedPatterns[0].type;
    }

    /**
     * Batch analyze multiple messages
     * @param {Array} messages - Array of message objects
     * @returns {Array} Analysis results for each message
     */
    analyzeMessages(messages) {
        return messages.map(msg => ({
            messageId: msg.id,
            timestamp: msg.timestamp,
            sender: msg.sender,
            analysis: this.analyzeText(msg.text)
        }));
    }
}

module.exports = new TextAnalyzer();
