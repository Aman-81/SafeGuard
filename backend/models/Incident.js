const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
    incidentId: {
        type: String,
        required: true,
        unique: true
    },
    studentId: {
        type: String,
        ref: 'Student'
    },
    severity: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    },
    type: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    analysis: {
        detectedPatterns: [String],
        matchedKeywords: [String],
        culturalContext: String,
        confidence: Number,
        severity: Number
    },
    recommendations: [String],
    status: {
        type: String,
        enum: ['new', 'reviewed', 'escalated', 'resolved'],
        default: 'new'
    },
    actionHistory: [{
        action: String,
        counselor: String,
        notes: String,
        timestamp: {
            type: Date,
            default: Date.now
        }
    }],
    timestamp: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Incident', incidentSchema);
