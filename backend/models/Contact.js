const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    contactId: {
        type: String,
        required: true,
        unique: true
    },
    studentId: {
        type: String,
        required: true,
        ref: 'Student'
    },
    type: {
        type: String,
        enum: ['chat', 'video', 'email'],
        required: true
    },
    counselor: {
        type: String,
        required: true
    },
    duration: {
        type: Number, // in minutes
        default: null
    },
    notes: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled'],
        default: 'completed'
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);
