const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    grade: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'low'
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'graduated'],
        default: 'active'
    },
    assignedCounselor: {
        type: String,
        required: true
    },
    enrollmentDate: {
        type: Date,
        default: Date.now
    },
    lastContact: {
        type: Date,
        default: null
    },
    notes: [{
        id: String,
        counselor: String,
        content: String,
        timestamp: {
            type: Date,
            default: Date.now
        },
        type: {
            type: String,
            enum: ['general', 'incident', 'progress'],
            default: 'general'
        }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
