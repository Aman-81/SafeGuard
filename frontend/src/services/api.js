/**
 * API Service for HTTP requests to backend
 */

const API_BASE_URL = '/api'

class APIService {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            return await response.json()
        } catch (error) {
            console.error(`API request failed: ${endpoint}`, error)
            throw error
        }
    }

    // Reports
    async getReports() {
        return this.request('/reports')
    }

    async getReport(reportId) {
        return this.request(`/reports/${reportId}`)
    }

    async updateReportStatus(reportId, status, notes = '') {
        return this.request(`/reports/${reportId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status, notes })
        })
    }

    // Alerts
    async getAlerts() {
        return this.request('/alerts')
    }

    async acknowledgeAlert(alertId, userId = 'counsellor-1') {
        return this.request(`/alerts/${alertId}/acknowledge`, {
            method: 'POST',
            body: JSON.stringify({ userId })
        })
    }

    // Statistics
    async getStatistics() {
        return this.request('/statistics')
    }

    // Chat
    async getChatMessages(count = 20) {
        return this.request(`/chat/messages?count=${count}`)
    }

    async sendChatMessage(senderId, text) {
        return this.request('/chat/messages', {
            method: 'POST',
            body: JSON.stringify({ senderId, text })
        })
    }

    async startSimulation() {
        return this.request('/chat/simulation/start', {
            method: 'POST'
        })
    }

    async stopSimulation() {
        return this.request('/chat/simulation/stop', {
            method: 'POST'
        })
    }

    async getChatUsers() {
        return this.request('/chat/users')
    }

    // Analysis
    async analyzeText(text, sender, messageId) {
        return this.request('/analyze/text', {
            method: 'POST',
            body: JSON.stringify({ text, sender, messageId })
        })
    }

    async analyzeImage(imageUrl, imageId) {
        return this.request('/analyze/image', {
            method: 'POST',
            body: JSON.stringify({ imageUrl, imageId })
        })
    }
}

export const API = new APIService()
