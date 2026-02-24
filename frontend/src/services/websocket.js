/**
 * WebSocket Service for Real-time Communication
 */

class WebSocketServiceClass {
    constructor() {
        this.ws = null
        this.reconnectAttempts = 0
        this.maxReconnectAttempts = 5
        this.reconnectDelay = 3000
        this.listeners = {
            connect: [],
            disconnect: [],
            alert: [],
            incident: [],
            message: []
        }
    }

    connect() {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            console.log('WebSocket already connected')
            return
        }

        try {
            this.ws = new WebSocket('ws://localhost:3000')

            this.ws.onopen = () => {
                console.log('WebSocket connected')
                this.reconnectAttempts = 0
                this.emit('connect')
            }

            this.ws.onclose = () => {
                console.log('WebSocket disconnected')
                this.emit('disconnect')
                this.attemptReconnect()
            }

            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error)
            }

            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data)
                    this.handleMessage(data)
                } catch (error) {
                    console.error('Error parsing WebSocket message:', error)
                }
            }
        } catch (error) {
            console.error('Error creating WebSocket:', error)
            this.attemptReconnect()
        }
    }

    handleMessage(data) {
        switch (data.type) {
            case 'connected':
                console.log('Server confirmed connection')
                break
            case 'alert':
                this.emit('alert', data.data)
                break
            case 'incident':
                this.emit('incident', data.data)
                break
            case 'alert_acknowledged':
                this.emit('message', data)
                break
            default:
                this.emit('message', data)
        }
    }

    attemptReconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++
            console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
            setTimeout(() => this.connect(), this.reconnectDelay)
        } else {
            console.error('Max reconnection attempts reached')
        }
    }

    disconnect() {
        if (this.ws) {
            this.ws.close()
            this.ws = null
        }
    }

    // Event listeners
    onConnect(callback) {
        this.listeners.connect.push(callback)
    }

    onDisconnect(callback) {
        this.listeners.disconnect.push(callback)
    }

    onAlert(callback) {
        this.listeners.alert.push(callback)
    }

    onIncident(callback) {
        this.listeners.incident.push(callback)
    }

    onMessage(callback) {
        this.listeners.message.push(callback)
    }

    emit(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data))
        }
    }

    send(data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data))
        } else {
            console.error('WebSocket is not connected')
        }
    }
}

export const WebSocketService = new WebSocketServiceClass()
