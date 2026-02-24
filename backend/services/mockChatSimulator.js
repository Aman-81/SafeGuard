const { v4: uuidv4 } = require('uuid');

/**
 * Mock Chat Simulator
 * Simulates a chat platform for demonstration purposes
 */

class MockChatSimulator {
    constructor() {
        this.messages = [];
        this.users = this.initializeUsers();
        this.isRunning = false;
        this.simulationInterval = null;
    }

    /**
     * Initialize mock users
     */
    initializeUsers() {
        return [
            { id: 'student-1', name: 'Alex Johnson', role: 'student' },
            { id: 'student-2', name: 'Jordan Smith', role: 'student' },
            { id: 'student-3', name: 'Taylor Brown', role: 'student' },
            { id: 'student-4', name: 'Morgan Davis', role: 'student' },
            { id: 'student-5', name: 'Casey Wilson', role: 'student' }
        ];
    }

    /**
     * Sample messages - mix of normal and problematic content
     */
    getSampleMessages() {
        return [
            // Normal messages
            { sender: 'student-1', text: 'Hey, did you finish the homework?', harmful: false },
            { sender: 'student-2', text: 'Yeah, it was pretty easy', harmful: false },
            { sender: 'student-3', text: 'Can someone help me with question 5?', harmful: false },
            { sender: 'student-4', text: 'Sure, I can help after class', harmful: false },
            { sender: 'student-1', text: 'Thanks! See you later', harmful: false },
            { sender: 'student-5', text: 'What time is the game tomorrow?', harmful: false },
            { sender: 'student-2', text: '3pm at the field', harmful: false },
            { sender: 'student-3', text: 'Cool, I\'ll be there', harmful: false },

            // Mildly problematic
            { sender: 'student-4', text: 'That was a stupid answer', harmful: true },
            { sender: 'student-2', text: 'You\'re such an idiot sometimes', harmful: true },
            { sender: 'student-5', text: 'Don\'t invite them to the party', harmful: true },

            // More serious
            { sender: 'student-3', text: 'Nobody likes you anyway', harmful: true },
            { sender: 'student-4', text: 'You\'re so ugly, no wonder you have no friends', harmful: true },
            { sender: 'student-2', text: 'Everyone hates you, just leave', harmful: true },

            // Severe
            { sender: 'student-5', text: 'You should just kill yourself', harmful: true },
            { sender: 'student-3', text: 'I\'m going to hurt you after school', harmful: true },
            { sender: 'student-4', text: 'Watch your back, you\'re dead', harmful: true }
        ];
    }

    /**
     * Start automatic message simulation
     * @param {Function} onMessage - Callback for each message
     * @param {number} interval - Interval in milliseconds
     */
    startSimulation(onMessage, interval = 5000) {
        if (this.isRunning) {
            console.log('Simulation already running');
            return;
        }

        this.isRunning = true;
        const samples = this.getSampleMessages();
        let index = 0;

        console.log('🎬 Starting chat simulation...');

        this.simulationInterval = setInterval(() => {
            if (index >= samples.length) {
                // Loop back or stop
                index = 0;
                // this.stopSimulation();
                // return;
            }

            const sample = samples[index];
            const message = this.createMessage(sample.sender, sample.text);
            this.messages.push(message);

            if (onMessage) {
                onMessage(message);
            }

            index++;
        }, interval);
    }

    /**
     * Stop automatic simulation
     */
    stopSimulation() {
        if (this.simulationInterval) {
            clearInterval(this.simulationInterval);
            this.simulationInterval = null;
            this.isRunning = false;
            console.log('🛑 Chat simulation stopped');
        }
    }

    /**
     * Create a message object
     * @param {string} senderId - User ID
     * @param {string} text - Message text
     * @returns {Object} Message object
     */
    createMessage(senderId, text) {
        const sender = this.users.find(u => u.id === senderId) || this.users[0];

        return {
            id: `msg-${Date.now()}-${uuidv4().substring(0, 8)}`,
            sender: {
                id: sender.id,
                name: sender.name,
                role: sender.role
            },
            text: text,
            timestamp: new Date().toISOString(),
            platform: 'Mock Chat Platform',
            channel: 'general-chat'
        };
    }

    /**
     * Send a custom message
     * @param {string} senderId - User ID
     * @param {string} text - Message text
     * @returns {Object} Created message
     */
    sendMessage(senderId, text) {
        const message = this.createMessage(senderId, text);
        this.messages.push(message);
        return message;
    }

    /**
     * Get all messages
     * @returns {Array} All messages
     */
    getAllMessages() {
        return this.messages;
    }

    /**
     * Get recent messages
     * @param {number} count - Number of messages to retrieve
     * @returns {Array} Recent messages
     */
    getRecentMessages(count = 20) {
        return this.messages.slice(-count);
    }

    /**
     * Clear all messages
     */
    clearMessages() {
        this.messages = [];
        console.log('All messages cleared');
    }

    /**
     * Get user by ID
     * @param {string} userId - User ID
     * @returns {Object|null} User object
     */
    getUser(userId) {
        return this.users.find(u => u.id === userId) || null;
    }

    /**
     * Get all users
     * @returns {Array} All users
     */
    getAllUsers() {
        return this.users;
    }

    /**
     * Generate random test scenario
     * @returns {Object} Test message
     */
    generateTestScenario() {
        const scenarios = [
            { sender: 'student-1', text: 'You\'re worthless, nobody wants you here' },
            { sender: 'student-2', text: 'I\'m going to beat you up after school' },
            { sender: 'student-3', text: 'Kill yourself, loser' },
            { sender: 'student-4', text: 'Everyone thinks you\'re ugly and fat' },
            { sender: 'student-5', text: 'Don\'t come to school tomorrow, you\'re dead' }
        ];

        const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
        return this.sendMessage(scenario.sender, scenario.text);
    }
}

module.exports = new MockChatSimulator();
