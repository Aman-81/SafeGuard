# 🚀 Quick Start Guide

## Running the Application

### Option 1: Using the Start Script (Recommended)
1. Navigate to the project folder
2. Double-click `start.bat`
3. Wait for both servers to start
4. Press any key when prompted to open the browser
5. The application will open at `http://localhost:5173`

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open your browser to: `http://localhost:5173`

---

## First Time Setup

If you haven't installed dependencies yet:

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

---

## Using the Application

### 1. Dashboard
- View real-time statistics
- See severity distribution
- Monitor recent incidents

### 2. Live Monitoring
- Click "Start Simulation" to see automated chat messages
- Watch real-time analysis and flagging
- Send test messages manually

**Try these test messages:**
- Normal: "Hey, how are you?"
- Medium: "You're stupid and ugly"
- Critical: "Kill yourself, loser"

### 3. Reports
- View all generated reports
- Filter by status (New/Reviewed/Resolved)
- Click any report to see full details
- Mark reports as reviewed or resolved

---

## Stopping the Application

- Close both terminal windows (Backend and Frontend)
- Or press `Ctrl+C` in each terminal

---

## Troubleshooting

### Backend won't start
- Make sure port 3000 is not in use
- Check that all dependencies are installed: `npm install`

### Frontend won't start
- Make sure port 5173 is not in use
- Check that all dependencies are installed: `npm install`

### WebSocket not connecting
- Make sure backend is running first
- Check browser console for errors
- Refresh the page

---

## Demo Flow for Presentation

1. **Start Application** (30 seconds)
   - Run `start.bat`
   - Show dashboard loading

2. **Dashboard Overview** (1 minute)
   - Explain statistics
   - Show severity distribution

3. **Live Monitoring** (2 minutes)
   - Start simulation
   - Show real-time flagging
   - Send test messages

4. **Reports** (2 minutes)
   - View generated reports
   - Show detailed report
   - Demonstrate status updates

5. **Key Points** (1 minute)
   - Real-time monitoring
   - Automated reporting
   - Counsellor alerts
   - Privacy-focused design

---

## Key Features to Highlight

✅ **Real-time Text Analysis** - NLP-powered detection
✅ **Automated Reporting** - Standardized, comprehensive reports
✅ **Instant Alerts** - WebSocket notifications to counsellors
✅ **Professional Dashboard** - Modern, intuitive interface
✅ **Severity-Based Prioritization** - Critical incidents flagged immediately
✅ **Privacy-Focused** - Web-only monitoring, explicit consent
✅ **Production-Ready** - Scalable architecture, cloud deployment ready

---

## Technical Stack

**Backend:**
- Node.js + Express
- WebSocket (ws)
- compromise.js (NLP)
- JSON file storage

**Frontend:**
- React
- Vite
- React Router
- WebSocket client

---

## Next Steps for Production

1. Integrate Google Vision API for image analysis
2. Migrate to PostgreSQL/MongoDB
3. Add user authentication
4. Set up email notifications (SendGrid)
5. Deploy to cloud (AWS/Azure/GCP)
6. Integrate with school platforms (Google Classroom, Teams)

---

**Need Help?** Check the full README.md for detailed documentation.
