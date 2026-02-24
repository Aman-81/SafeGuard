<div align="center">

# 🛡️ SafeGuard
### Online Harassment Auto-Report Tool for Schools

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![Languages](https://img.shields.io/badge/Languages-6%20Supported-purple)](RESEARCH_AND_SOLUTIONS.md#7-multilingual-detection-the-research-basis)
[![Keywords](https://img.shields.io/badge/Keywords-912%2B-red)](backend/data/keywords)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

**A multilingual, culturally-aware cyberbullying detection and reporting system designed for schools worldwide.**

[🚀 Quick Start](#️-installation--setup) · [📖 Research](RESEARCH_AND_SOLUTIONS.md) · [✨ Features](#-features) · [🤝 Contribute](CONTRIBUTING.md) · [🔒 Security](SECURITY.md)

</div>

---

A comprehensive, **multilingual** web-based system designed to monitor online communications, detect cyberbullying and harassment across **6 languages**, and provide automated reporting and alerts to school counsellors. Features dual portals for students and counselors with age-appropriate content and cultural awareness.

## 🎯 Project Overview

Schools lack structured tools to monitor cyberbullying and online harassment, especially in multilingual environments. Manual monitoring is inefficient and culturally insensitive. **SafeGuard** provides:

- **🌍 Multilingual Detection**: Supports 6 languages (English, Hindi, Japanese, Korean, Bengali, Indonesian) with 912+ keywords
- **🎭 Cultural Awareness**: Detects 11 cultural harassment patterns (caste discrimination, ijime, wangtta, etc.)
- **👥 Dual Portal System**: Separate interfaces for students and counselors
- **🔒 Anonymous Reporting**: Students can report incidents anonymously without fear
- **📊 Real-time Analytics**: Data-driven insights and trend analysis
- **🚨 Smart Alert System**: Real-time alerts to counsellors via WebSocket and email
- **📱 Age-Appropriate Content**: Tailored resources for different age groups (6-10, 11-14, 15-18)

## 🏆 Intended Impact

- ✅ Protect school children from online abuse **across cultures and languages**
- ✅ Empower students with anonymous reporting tools
- ✅ Provide counsellors with data-driven insights
- ✅ Create documentation trails for incidents
- ✅ Promote safe digital learning environments globally
- ✅ Enable quick response to serious incidents with cultural context

## 🚀 Technology Stack

### Backend
- **Node.js + Express**: Fast, reliable API server
- **WebSocket (ws)**: Real-time bidirectional communication
- **compromise.js**: Natural language processing for text analysis
- **franc**: Language detection for 18+ Asian languages
- **JSON File Storage**: Lightweight data persistence (scalable to PostgreSQL/MongoDB)

### Frontend
- **React 18**: Modern, component-based UI
- **Vite**: Fast development and build tooling
- **React Router v6**: Client-side routing with dual portal support
- **WebSocket Client**: Real-time updates

### Deployment
- **Cloud-based SaaS**: Instant school access with centralized updates
- **Optional On-Premise**: For schools requiring strict data isolation

## 📋 Features

### 🌍 1. Multilingual Detection System (Phase 1)
- **6 Languages Supported**: English, Hindi, Japanese, Korean, Bengali, Indonesian
- **912+ Keywords**: Comprehensive harassment detection across languages
- **18+ Language Detection**: Automatic language identification using franc library
- **95%+ Accuracy**: For texts longer than 20 characters
- **Romanization Support**: Handles non-Latin scripts

### 🎭 2. Cultural Awareness (Phase 1)
- **11 Cultural Patterns Detected**:
  - Caste Discrimination (India/Bangladesh)
  - Religious Insults (India/Bangladesh/Indonesia)
  - Ijime - Systematic bullying (Japan)
  - Wangtta - Systematic ostracism (Korea)
  - Colorism (India/Bangladesh)
  - LGBTQ+ Slurs (India)
  - Appearance Bullying (Korea)
  - Online Mob Behavior (Korea)
  - Islamic Sensitivity (Indonesia)
  - Social Exclusion (Japan)
  - Academic Pressure (Korea)
- **Cultural Severity Calibration**: Severity scores adjusted based on cultural context
- **Legal Context Documentation**: Recommendations aligned with local laws

### 👥 3. Dual Portal System
#### **Student Portal**
- **Age Selector**: Choose age group (6-10, 11-14, 15-18) for appropriate content
- **Student Home Page**: Age-appropriate safety resources and information
- **Counselor Directory**: Find and contact school counselors
- **Anonymous Reporting**: Submit incidents without revealing identity
- **Privacy-First Design**: No IP logging, encrypted storage

#### **Counselor Portal**
- **Dashboard**: Real-time statistics and incident overview
- **Incident Feed**: Live monitoring of flagged incidents
- **Student List**: View all students with incident history
- **Student Profiles**: Detailed student information and patterns
- **Reports Management**: Comprehensive report tracking and status updates
- **Trend Analytics**: Data-driven insights and visualizations

### 🔒 4. Anonymous Student Help Portal (Phase 2)
- Multi-language submission form (6 languages)
- Category selection (6 categories)
- Severity self-assessment (4 levels)
- File upload for evidence (images, PDFs, 5MB limit)
- Auto-generated incident ID for tracking
- Critical alert system for counselors
- Beautiful success confirmation

### 📊 5. Trend Analytics (Phase 2)
- Time-series graphs (daily/weekly/monthly trends)
- Language distribution pie chart
- Category breakdown bar chart
- Severity heatmap
- Cultural pattern frequency display
- Top detected keywords (anonymized)
- Dashboard statistics cards
- Export reports as JSON
- Real-time data updates

### 🤖 6. Text Analysis
- Keyword-based detection (profanity, threats, harassment patterns)
- Sentiment analysis using NLP
- Context-aware scoring with severity levels (1-10)
- Pattern recognition for cyberbullying behaviors
- Automatic language detection
- Cultural context integration

### 🖼️ 7. Image Analysis
- Mock analysis for prototype demonstration
- Production-ready integration structure for Google Vision API
- Harmful content detection
- NSFW and violence detection

### 📝 8. Automated Reporting
- Standardized report templates
- Evidence collection (messages, images, timestamps, participants)
- Severity classification with cultural context
- Contextual information gathering
- Automated recommendations based on severity and culture
- Follow-up action plans

### 🚨 9. Alert System
- Real-time WebSocket alerts to counsellors
- Email notifications for high-severity incidents (7+/10)
- Alert prioritization based on severity
- Alert acknowledgment tracking
- Critical alerts for anonymous reports

### 📈 10. Dashboard Interface
- Real-time statistics and metrics
- Severity distribution visualization
- Recent incidents feed
- Live monitoring view with chat simulation
- Comprehensive reports management
- Student management system

### 🚫 11. Spam Prevention & Rate Limiting
- **Report Frequency Monitoring**: Tracks how many reports each student submits
- **Configurable Limits**: Default maximum 9 reports per student in 15 days
- **Automatic Blocking**: Students automatically blocked after exceeding limit
- **Temporary Block**: 15-day cooldown period before student can report again
- **Warning System**: Students warned at 7 reports (before reaching limit)
- **Counselor Override**: Counselors can manually unblock if needed
- **Prevents Spam**: Protects counselors from false/repetitive reports
- **Prevents Fatigue**: Reduces counselor burnout from excessive reports
- **Audit Trail**: All blocks and warnings logged for accountability
- **Fair Usage**: Ensures reporting system is used responsibly

### 📚 12. Student Awareness & Education System
- **Harassment Recognition**: Teaches students what constitutes harassment
  - Cyberbullying examples and definitions
  - Cultural harassment patterns explained
  - Difference between jokes and harassment
  - Recognizing warning signs
  
- **Victim Support**: Guides students who experience harassment
  - How to report incidents safely
  - Anonymous reporting options
  - What happens after reporting
  - Support resources available
  - Counselor contact information
  
- **Prevention Education**: Teaches students not to harass others
  - Impact of harassment on victims
  - Empathy building exercises
  - Positive online behavior
  - Digital citizenship principles
  - Bystander intervention strategies
  
- **Consequences Awareness**: Clear explanation of harassment consequences
  - School disciplinary actions
  - Academic consequences
  - Legal implications (age-appropriate)
  - Social and emotional impact
  - Long-term effects on future opportunities
  
- **Age-Appropriate Content**: Tailored for different age groups
  - **6-10 years**: Simple language, emoji-based, basic kindness
  - **11-14 years**: Detailed examples, peer pressure, social media safety
  - **15-18 years**: Legal consequences, college/career impact, comprehensive resources
  
- **Interactive Learning**: Engaging educational materials
  - Safety quizzes and scenarios
  - Real-life case studies (anonymized)
  - Interactive decision trees
  - Video resources and guides
  - Downloadable safety guides

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend server will start on `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📖 Usage Guide

### For Demonstration/Testing

1. **Start Both Servers**:
   - Backend: `cd backend && npm start`
   - Frontend: `cd frontend && npm run dev`

2. **Access the Dashboard**:
   - Open `http://localhost:5173` in your browser

3. **Try the Features**:
   - **Dashboard**: View statistics and recent incidents
   - **Live Monitoring**: Click "Start Simulation" to see automated chat messages being analyzed in real-time
   - **Reports**: View all generated reports, filter by status, and mark as reviewed/resolved

4. **Test Manual Messages**:
   - Go to "Live Monitoring"
   - Select a user from the dropdown
   - Type a test message (try phrases like "you're stupid" or "nobody likes you")
   - Watch it get analyzed and flagged in real-time

### Platform Monitoring Scope

The system monitors **web-based platforms only** where users explicitly enable Monitoring Mode:
- ✅ Google Classroom (web)
- ✅ Discord Web
- ✅ Microsoft Teams Web
- ✅ Custom LMS websites
- ✅ Any browser-based chat platform

**Not supported**: Native mobile apps (WhatsApp, Instagram, Telegram apps)

This approach is legal, ethical, and technically feasible while respecting user privacy.

## 🔐 Privacy & Compliance

### Data Protection
- All messages and reports are encrypted
- Role-based access controls (counsellors only see relevant reports)
- Configurable data retention policies
- Anonymization options where appropriate

### Compliance Considerations
- FERPA (Family Educational Rights and Privacy Act)
- COPPA (Children's Online Privacy Protection Act)
- GDPR (General Data Protection Regulation)

### Deployment Models
- **Cloud SaaS**: Centralized, instant access, automatic updates
- **On-Premise**: For schools requiring strict data isolation

## 📊 API Endpoints

### Analysis
- `POST /api/analyze/text` - Analyze text for harassment (multilingual)
- `POST /api/analyze/image` - Analyze image for harmful content

### Reports
- `GET /api/reports` - Get all reports
- `GET /api/reports/:reportId` - Get specific report
- `PATCH /api/reports/:reportId/status` - Update report status

### Alerts
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts/:alertId/acknowledge` - Acknowledge alert

### Statistics
- `GET /api/statistics` - Get dashboard statistics

### Chat Simulation
- `GET /api/chat/messages` - Get recent messages
- `POST /api/chat/messages` - Send a message
- `POST /api/chat/simulation/start` - Start auto-simulation
- `POST /api/chat/simulation/stop` - Stop auto-simulation

### Anonymous Reporting (Phase 2)
- `POST /api/anonymous/submit` - Submit anonymous report
- `GET /api/anonymous/status/:id` - Track report status
- `GET /api/anonymous/reports/pending` - Get counselor queue
- `GET /api/anonymous/statistics` - Get statistics
- `PUT /api/anonymous/reports/:id/status` - Update status

### Analytics (Phase 2)
- `GET /api/analytics` - Get all analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/trends` - Time series data
- `GET /api/analytics/languages` - Language distribution
- `GET /api/analytics/categories` - Category breakdown
- `GET /api/analytics/cultural-patterns` - Cultural patterns
- `GET /api/analytics/keywords` - Top keywords
- `GET /api/analytics/export` - Export full report

### Students Management
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student profile
- `GET /api/students/:id/incidents` - Get student incidents

### Incidents Management
- `GET /api/incidents` - Get all incidents
- `GET /api/incidents/:id` - Get specific incident
- `PATCH /api/incidents/:id/status` - Update incident status

## 🎨 Design Philosophy

### Professional & Modern
- Dark theme optimized for reduced eye strain
- Severity-based color coding (green → yellow → orange → red)
- Smooth animations and transitions
- Responsive design for all screen sizes

### User Experience
- Intuitive navigation
- Real-time updates without page refresh
- Clear visual hierarchy
- Accessible and keyboard-friendly

## 🔄 Future Enhancements

### For Production
1. **Google Vision API Integration**: Replace mock image analysis with actual ML-powered detection
2. **Database Migration**: Move from JSON files to PostgreSQL/MongoDB for scalability
3. **Email Service**: Integrate SendGrid or AWS SES for email notifications
4. **Authentication**: Add proper user authentication and authorization
5. **Platform Integrations**: Direct integration with Google Classroom, Discord, Teams APIs
6. **Advanced ML**: Custom-trained models for better detection accuracy
7. **Multi-language Support**: Detect harassment in multiple languages
8. **Mobile App**: Native mobile apps for counsellors

## 📁 Project Structure

```
OnlineHarassmentTool/
├── backend/
│   ├── server.js                      # Main Express server with WebSocket
│   ├── services/
│   │   ├── textAnalyzer.js            # Text analysis service
│   │   ├── multilingualEngine.js      # Multilingual detection (Phase 1)
│   │   ├── languageDetector.js        # Language detection (Phase 1)
│   │   ├── imageAnalyzer.js           # Image analysis service
│   │   ├── reportGenerator.js         # Report generation
│   │   ├── alertSystem.js             # Alert notifications
│   │   ├── mockChatSimulator.js       # Chat simulation
│   │   ├── anonymousHandler.js        # Anonymous reports (Phase 2)
│   │   ├── analyticsEngine.js         # Analytics (Phase 2)
│   │   ├── studentManager.js          # Student management
│   │   └── incidentManager.js         # Incident management
│   ├── routes/
│   │   ├── anonymous.js               # Anonymous reporting routes
│   │   └── analytics.js               # Analytics routes
│   ├── database/
│   │   └── database.js                # Data persistence layer
│   ├── data/
│   │   ├── keywords.json              # English keywords database
│   │   ├── keywords/                  # Multilingual keywords (Phase 1)
│   │   │   ├── hindi_keywords.json    # 212 Hindi keywords
│   │   │   ├── japanese_keywords.json # 205 Japanese keywords
│   │   │   ├── korean_keywords.json   # 198 Korean keywords
│   │   │   ├── bengali_keywords.json  # 152 Bengali keywords
│   │   │   └── indonesian_keywords.json # 145 Indonesian keywords
│   │   ├── cultural/
│   │   │   └── severity_presets.json  # Cultural severity calibration
│   │   ├── reportTemplate.json        # Report template
│   │   ├── reports.json               # Generated reports
│   │   ├── alerts.json                # Alert data
│   │   ├── users.json                 # User data
│   │   ├── students.json              # Student profiles
│   │   ├── incidents.json             # Incident records
│   │   ├── anonymous_reports.json     # Anonymous submissions
│   │   └── critical_alerts.json       # Critical alerts
│   ├── test_multilingual.js           # Multilingual tests
│   ├── test_cases_multilingual.js     # Test cases
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx                    # Main application with dual portal routing
│   │   ├── main.jsx                   # Entry point
│   │   ├── index.css                  # Design system & styles
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx          # Original dashboard (deprecated)
│   │   │   ├── CounselorDashboard.jsx # Counselor dashboard
│   │   │   ├── IncidentFeed.jsx       # Incident monitoring
│   │   │   ├── StudentList.jsx        # Student list view
│   │   │   ├── StudentProfile.jsx     # Student profile details
│   │   │   ├── ReportsView.jsx        # Reports management
│   │   │   ├── MonitoringView.jsx     # Live monitoring
│   │   │   ├── StudentHomePage.jsx    # Student home (Phase 2)
│   │   │   └── CounselorDirectory.jsx # Counselor directory (Phase 2)
│   │   ├── components/
│   │   │   ├── RoleSelector.jsx       # Role selection (student/counselor)
│   │   │   ├── AgeSelector.jsx        # Age group selection
│   │   │   ├── IncidentCard.jsx       # Incident display component
│   │   │   ├── IncidentDetailModal.jsx # Incident details modal
│   │   │   ├── AnonymousPortal.jsx    # Anonymous reporting (Phase 2)
│   │   │   ├── AnonymousPortal.css    # Anonymous portal styles
│   │   │   ├── TrendAnalytics.jsx     # Analytics dashboard (Phase 2)
│   │   │   └── TrendAnalytics.css     # Analytics styles
│   │   └── services/
│   │       ├── api.js                 # API service
│   │       └── websocket.js           # WebSocket service
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docs/                              # Additional documentation
├── shared/                            # Shared utilities
├── start.bat                          # Windows startup script
├── README.md                          # This file
├── FEATURES_AND_FLOW.md              # Detailed features documentation
├── PHASE_TRACKER.md                  # Development phase tracking
└── QUICKSTART.md                     # Quick start guide
```

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [README.md](README.md) | This file — project overview |
| [RESEARCH_AND_SOLUTIONS.md](RESEARCH_AND_SOLUTIONS.md) | 📖 Research foundation, 8 real-world cases, cultural patterns |
| [FEATURES_AND_FLOW.md](FEATURES_AND_FLOW.md) | Detailed feature specifications |
| [PHASE_TRACKER.md](PHASE_TRACKER.md) | Development phases and roadmap |
| [QUICKSTART.md](QUICKSTART.md) | 5-minute setup guide |
| [CHANGELOG.md](CHANGELOG.md) | Version history |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards |
| [SECURITY.md](SECURITY.md) | Security policy and vulnerability reporting |

---

## 🤝 Contributing

We welcome contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Development setup guide
- Branch strategy and PR process
- **Multilingual keyword contribution guidelines**
- Code style and testing requirements

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

## 🎓 Hackathon Presentation Tips

### Key Talking Points
1. **Problem Statement**: Schools need automated tools to combat cyberbullying
2. **Solution**: Real-time monitoring with AI-powered detection
3. **Technology**: Modern stack (React + Node.js) for fast, reliable prototyping
4. **Impact**: Protects students, helps counsellors, creates safer environments
5. **Scalability**: Cloud SaaS model for instant deployment to multiple schools

### Demo Flow
1. Show Dashboard with statistics
2. Start simulation to demonstrate real-time monitoring
3. Show a message being flagged
4. View the generated report with recommendations
5. Demonstrate alert system
6. Highlight privacy and compliance features

### Judge-Friendly Answers
- **Why Node.js?** Fast prototyping, excellent for real-time features, integrates well with browser-based monitoring
- **Privacy concerns?** Web-only monitoring with explicit consent, encryption, role-based access
- **Scalability?** Cloud SaaS architecture, can handle multiple schools simultaneously
- **Accuracy?** Rule-based + NLP for prototype, ready for ML integration in production

## 📞 Support

For questions or issues, please refer to the documentation or create an issue in the repository.

---

**Built with ❤️ for safer digital learning environments**
