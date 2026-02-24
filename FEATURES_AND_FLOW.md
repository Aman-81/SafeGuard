# 🛡️ Online Harassment Auto-Report Tool - Features & Flow

## 📋 Complete Feature List

### 🎯 Core Features

#### 1. Real-Time Text Monitoring & Analysis
**What it does:**
- Monitors chat messages in real-time
- Analyzes text for harassment, threats, cyberbullying, profanity, and exclusion
- Uses Natural Language Processing (NLP) for sentiment analysis
- Assigns severity scores (1-10 scale)
- Calculates confidence levels for detections

**Technical Implementation:**
- compromise.js for NLP
- 50+ keyword patterns across 5 categories
- Context-aware detection (not just keyword matching)
- Sentiment scoring

**Categories Detected:**
1. **Profanity** (e.g., "stupid", "idiot", "loser")
2. **Threats** (e.g., "kill yourself", "hurt you", "watch your back")
3. **Harassment** (e.g., "nobody likes you", "everyone hates you")
4. **Cyberbullying** (e.g., "expose you", "spread rumors", "ruin your life")
5. **Exclusion** (e.g., "don't invite", "stay away", "ignore them")

---

#### 2. Image Analysis System
**What it does:**
- Analyzes images for harmful content
- Detects violence, inappropriate content, and harassment imagery
- Assigns severity scores to flagged images

**Current Status:**
- Mock analysis for demonstration
- Production-ready structure for Google Vision API integration

**Capabilities:**
- NSFW detection
- Violence detection
- Weapon detection
- Harassment imagery detection

---

#### 3. Automated Report Generation
**What it does:**
- Automatically creates standardized incident reports
- Collects and organizes evidence
- Generates severity-based recommendations
- Creates follow-up action plans

**Report Contents:**
- Unique Report ID
- Timestamp
- Incident type and severity
- Participants (aggressor and victim)
- Evidence (messages, images, context)
- Detected patterns analysis
- Sentiment scores
- Automated recommendations
- Follow-up requirements and deadlines

**Recommendation Examples:**
- **Critical (8-10)**: "IMMEDIATE ACTION REQUIRED: Contact administration and parents"
- **High (5-7)**: "Schedule immediate meeting with both students"
- **Medium (3-4)**: "Schedule counseling session"
- **Low (1-2)**: "Monitor situation for patterns"

---

#### 4. Real-Time Alert System
**What it does:**
- Sends instant alerts to school counsellors
- Prioritizes alerts based on severity
- Supports multiple notification channels
- Tracks alert acknowledgment

**Alert Channels:**
- WebSocket (real-time browser notifications)
- Email notifications (for severity 7+)
- Dashboard notifications

**Alert Levels:**
- 🚨 **Critical (9-10)**: Immediate notification + email
- ⚠️ **High (7-8)**: Urgent alert + email
- ⚡ **Medium (5-6)**: Standard alert
- ℹ️ **Low (3-4)**: Logged for review

---

#### 5. Professional Dashboard Interface
**What it does:**
- Provides real-time overview of all incidents
- Displays key statistics and metrics
- Shows severity distribution
- Lists recent incidents

**Dashboard Components:**
- **Statistics Cards:**
  - Total Reports (all time)
  - Today's Incidents
  - Active Alerts
  - Resolution Rate

- **Severity Distribution Chart:**
  - Visual breakdown by severity level
  - Percentage distribution
  - Color-coded bars

- **Recent Incidents Feed:**
  - Last 5 flagged incidents
  - Quick severity indicators
  - Incident type labels

---

#### 6. Live Monitoring View
**What it does:**
- Shows real-time chat message stream
- Displays analysis results inline
- Allows manual message testing
- Controls chat simulation

**Features:**
- Color-coded message severity
- Inline flagged content alerts
- Detected patterns display
- User selection for testing
- Start/Stop simulation controls

**Visual Indicators:**
- 🔴 Red border: Critical (8-10)
- 🟠 Orange border: High (5-7)
- 🟡 Yellow border: Medium (3-4)
- 🟢 Green border: Low (1-2)

---

#### 7. Reports Management System
**What it does:**
- Lists all generated reports
- Filters reports by status
- Shows detailed report information
- Manages report workflow

**Features:**
- Filter by status (All/New/Reviewed/Resolved)
- Click to view full report details
- Evidence viewer
- Pattern analysis display
- Status update buttons
- Recommendations list

**Report Statuses:**
- **New**: Just created, needs review
- **Reviewed**: Counsellor has reviewed
- **Resolved**: Action taken, incident closed

---

#### 8. Mock Chat Simulator
**What it does:**
- Simulates student chat for demonstration
- Generates realistic message scenarios
- Allows testing of detection system

**Features:**
- 5 mock student users
- Automated message generation
- Mix of normal and problematic content
- Configurable simulation speed
- Manual message injection

**Sample Messages:**
- Normal: "Hey, did you finish the homework?"
- Mild: "That was a stupid answer"
- Moderate: "Nobody likes you anyway"
- Severe: "You should just kill yourself"

---

### 🌍 Phase 1: Multilingual & Cultural Features

#### 9. Multilingual Detection System
**What it does:**
- Automatically detects language of text (18+ Asian languages)
- Routes to appropriate language analyzer
- Supports 6 languages with full keyword databases
- Handles code-mixed text and romanization

**Technical Implementation:**
- franc library for language detection
- 912+ keywords across 6 languages
- Language-specific analyzers
- Cultural context integration

**Supported Languages:**
- **Full Support**: English, Hindi, Japanese, Korean, Bengali, Indonesian
- **Detection Only**: Tamil, Telugu, Marathi, Urdu, Mandarin, Thai, Tagalog, Vietnamese, Malay, Sinhala, Nepali, Burmese

---

#### 10. Cultural Context Detection
**What it does:**
- Detects 11 culture-specific harassment patterns
- Calibrates severity based on cultural context
- Provides culturally-aware recommendations
- Documents legal context by country

**Cultural Patterns Detected:**
1. **Caste Discrimination** (India/Bangladesh) - Severity 10
2. **Religious Insults** (India/Bangladesh/Indonesia) - Severity 9-10
3. **Ijime** (Japan) - Systematic bullying - Severity 9
4. **Wangtta** (Korea) - Systematic ostracism - Severity 9
5. **Colorism** (India/Bangladesh) - Severity 7
6. **LGBTQ+ Slurs** (India) - Severity 9
7. **Appearance Bullying** (Korea) - Severity 8
8. **Online Mob Behavior** (Korea) - Severity 9
9. **Islamic Sensitivity** (Indonesia) - Severity 10
10. **Social Exclusion** (Japan) - Severity 8
11. **Academic Pressure** (Korea) - Severity 7

**Countries Covered:**
- India, Bangladesh, Japan, Korea, Indonesia, Thailand, Philippines, Vietnam

---

### 👥 Phase 2: Dual Portal System

#### 11. Role Selection System
**What it does:**
- Allows users to choose between Student and Counselor portals
- Provides age-appropriate content for students
- Persists role selection across sessions
- Enables portal switching

**Features:**
- Beautiful role selection screen
- Student/Counselor role cards
- Age group selection (6-10, 11-14, 15-18)
- localStorage persistence
- Switch portal button

---

#### 12. Student Portal
**What it does:**
- Provides safe, age-appropriate resources for students
- Enables anonymous incident reporting
- Connects students with counselors
- Educates about online safety

**Components:**
- **Student Home Page:**
  - Age-appropriate safety tips
  - Interactive safety cards
  - Emergency resources
  - Quick report button
  
- **Counselor Directory:**
  - List of available counselors
  - Contact information
  - Specializations
  - Availability status
  
- **Anonymous Reporting:**
  - Multi-language form (6 languages)
  - Category selection
  - Severity assessment
  - File upload
  - Incident ID tracking

**Age-Appropriate Content:**
- **6-10 years**: Simple language, emoji-rich, basic safety
- **11-14 years**: Moderate detail, social media safety
- **15-18 years**: Comprehensive resources, legal information

---

#### 13. Counselor Portal Enhancements
**What it does:**
- Provides comprehensive student management
- Real-time incident monitoring
- Detailed student profiles
- Data-driven insights

**New Features:**
- **Enhanced Dashboard:**
  - Real-time statistics
  - Incident overview
  - Quick actions
  - Alert summary
  
- **Incident Feed:**
  - Live incident stream
  - Severity-based filtering
  - Status management
  - Quick actions
  - Cultural context display
  
- **Student List:**
  - All students view
  - Search functionality
  - Filter by grade/status
  - Incident count per student
  - Quick profile access
  
- **Student Profiles:**
  - Personal information
  - Incident history
  - Behavioral patterns
  - Cultural context
  - Action timeline
  - Notes and observations
  
- **Incident Detail Modal:**
  - Full incident information
  - Evidence viewer
  - Cultural patterns
  - Detected language
  - Severity analysis
  - Recommended actions
  - Status updates

---

#### 14. Anonymous Student Help Portal
**What it does:**
- Enables students to report incidents anonymously
- Provides safe, judgment-free reporting
- Supports multiple languages
- Generates tracking IDs

**Features:**
- Multi-language UI (6 languages)
- Category selection (Bullying, Harassment, Threats, etc.)
- Severity self-assessment (Mild, Moderate, Serious, Critical)
- File upload (images, PDFs, 5MB limit)
- Auto-generated incident ID
- Privacy-first design (no IP logging)
- Beautiful success confirmation
- Status tracking capability

**Privacy Features:**
- No personal information required
- No IP address logging
- Encrypted storage
- Secure file handling
- Anonymous counselor queue

---

#### 15. Trend Analytics Dashboard
**What it does:**
- Provides data-driven insights
- Visualizes harassment trends
- Shows language and cultural patterns
- Enables data export

**Visualizations:**
- **Time-Series Graphs:**
  - Daily/weekly/monthly trends
  - Incident count over time
  - Severity trends
  
- **Language Distribution:**
  - Pie chart of detected languages
  - Percentage breakdown
  
- **Category Breakdown:**
  - Bar chart by incident type
  - Severity distribution
  
- **Cultural Patterns:**
  - Frequency of cultural patterns
  - Geographic distribution
  
- **Top Keywords:**
  - Most detected keywords (anonymized)
  - Trend analysis

**Features:**
- Period selector (day/week/month)
- Export to JSON
- Real-time updates
- Dashboard statistics cards
- Filterable data

---

#### 16. Spam Prevention & Rate Limiting System
**What it does:**
- Prevents students from submitting excessive reports
- Protects counselors from spam and false reports
- Implements fair usage policies
- Reduces counselor fatigue and burnout

**Features:**
- **Report Tracking:**
  - Monitors report count per student
  - Tracks submission timestamps
  - Calculates reports within rolling 15-day window
  - Real-time counter display
  
- **Automatic Limits:**
  - Maximum 9 reports per student in 15 days
  - Configurable threshold (adjustable by admin)
  - Rolling window calculation
  - Automatic enforcement
  
- **Warning System:**
  - Warning at 7 reports (80% of limit)
  - Visual indicator showing remaining reports
  - Countdown to limit reset
  - Educational message about fair usage
  
- **Blocking Mechanism:**
  - Automatic block at 9th report
  - 15-day cooldown period
  - Clear notification to student
  - Explanation of block reason
  - Block expiration date shown
  
- **Counselor Controls:**
  - View student report history
  - Manual unblock capability
  - Override automatic blocks
  - Add notes to blocked students
  - Adjust thresholds per student
  
- **Audit & Accountability:**
  - All blocks logged with timestamp
  - Counselor actions recorded
  - Student notified of block
  - Unblock reasons documented
  - Report history preserved

**Technical Implementation:**
- Database tracking of report submissions
- Rolling window calculation algorithm
- Automated notification system
- Counselor dashboard integration
- Student portal block screen

**Benefits:**
- ✅ Prevents spam and false reports
- ✅ Reduces counselor workload
- ✅ Prevents counselor burnout
- ✅ Encourages responsible reporting
- ✅ Maintains system integrity
- ✅ Fair usage enforcement
- ✅ Protects against abuse

**Example Scenario:**
```
Day 1-10: Student submits 6 reports → Normal usage
Day 11: Student submits 7th report → Warning shown: "2 reports remaining in next 4 days"
Day 12: Student submits 8th report → Warning shown: "1 report remaining in next 3 days"
Day 13: Student submits 9th report → Automatic block for 15 days
Day 28: Block expires → Student can report again
```

---

#### 17. Student Awareness & Education System
**What it does:**
- Educates students about harassment and its consequences
- Teaches how to recognize and report harassment
- Prevents students from becoming harassers
- Provides age-appropriate safety resources

**Components:**

##### 1. Harassment Recognition Module
**What students learn:**
- **What is Harassment?**
  - Clear definitions with examples
  - Cyberbullying vs. normal conflicts
  - Cultural harassment patterns
  - Verbal, visual, and written harassment
  - Online vs. offline harassment
  
- **Types of Harassment:**
  - Bullying and intimidation
  - Threats and violence
  - Exclusion and isolation
  - Sexual harassment
  - Racial and religious harassment
  - LGBTQ+ harassment
  
- **Warning Signs:**
  - Recognizing when you're being harassed
  - Identifying harassment of others
  - Understanding escalation patterns
  - Knowing when to seek help

##### 2. Victim Support & Reporting
**What students learn:**
- **How to Report Safely:**
  - Step-by-step reporting guide
  - Anonymous reporting option
  - What information to include
  - Evidence collection tips
  - When to report immediately
  
- **What Happens After Reporting:**
  - Investigation process explained
  - Counselor involvement
  - Confidentiality protections
  - Timeline expectations
  - Support available during process
  
- **Support Resources:**
  - School counselor contacts
  - Hotline numbers (age-appropriate)
  - Online support communities
  - Mental health resources
  - Parent/guardian involvement

##### 3. Prevention Education
**Teaching students NOT to harass:**
- **Impact Awareness:**
  - Emotional harm to victims
  - Mental health consequences
  - Academic performance effects
  - Long-term psychological damage
  - Suicide risk awareness
  
- **Empathy Building:**
  - "Walk in their shoes" exercises
  - Real victim testimonials (anonymized)
  - Understanding different perspectives
  - Cultural sensitivity training
  - Emotional intelligence development
  
- **Positive Behavior:**
  - Digital citizenship principles
  - Respectful online communication
  - Conflict resolution skills
  - Bystander intervention
  - Being an upstander, not a bystander
  
- **Think Before You Post:**
  - Permanent digital footprint
  - Screenshot culture awareness
  - Privacy considerations
  - Reputation management
  - Professional consequences

##### 4. Consequences Awareness
**Clear explanation of what happens to harassers:**

- **School Consequences:**
  - Verbal warning
  - Parent/guardian notification
  - Detention or suspension
  - Expulsion (severe cases)
  - Permanent record notation
  - Loss of privileges (sports, clubs, etc.)
  
- **Academic Impact:**
  - Disciplinary record
  - College application effects
  - Scholarship disqualification
  - Recommendation letter impact
  - Academic probation
  
- **Legal Consequences (Age-Appropriate):**
  - **6-10 years**: "Breaking school rules has consequences"
  - **11-14 years**: "Serious harassment can involve police"
  - **15-18 years**: Detailed legal information:
    - Criminal charges possible
    - Juvenile court proceedings
    - Restraining orders
    - Civil lawsuits
    - Criminal record implications
    - College/career impact
  
- **Social & Emotional Impact:**
  - Loss of friendships
  - Social isolation
  - Guilt and shame
  - Mental health effects
  - Damaged reputation
  - Family disappointment

##### 5. Age-Appropriate Content Delivery

**6-10 Years (Elementary):**
- 🎨 Colorful, emoji-rich interface
- 📖 Simple language and short sentences
- 🎮 Interactive games and quizzes
- 🎭 Cartoon characters and stories
- ✅ Basic kindness principles
- 🌈 Positive reinforcement focus
- **Topics**: Be kind, tell an adult, don't hurt others

**11-14 Years (Middle School):**
- 📱 Social media safety focus
- 👥 Peer pressure scenarios
- 🎯 Real-world examples
- 💬 Discussion prompts
- 📊 Statistics and facts
- 🎬 Video testimonials
- **Topics**: Cyberbullying, exclusion, reporting, consequences

**15-18 Years (High School):**
- ⚖️ Legal consequences detailed
- 🎓 College/career impact
- 📰 News articles and case studies
- 💼 Professional implications
- 🌍 Cultural awareness
- 🧠 Mental health resources
- **Topics**: Legal issues, digital footprint, empathy, intervention

##### 6. Interactive Learning Materials

**Quizzes & Assessments:**
- "Is this harassment?" scenario quiz
- Bystander intervention decision tree
- Reporting process knowledge check
- Empathy assessment
- Safety knowledge test

**Case Studies:**
- Real incidents (anonymized)
- Multiple perspectives shown
- Outcome explanations
- Lessons learned
- Discussion questions

**Interactive Tools:**
- Harassment severity calculator
- Reporting walkthrough simulator
- Consequence explorer
- Support resource finder
- Safety plan builder

**Downloadable Resources:**
- Safety tips PDF
- Parent discussion guide
- Reporting checklist
- Emergency contacts card
- Digital citizenship poster

**Technical Implementation:**
- Integrated into Student Portal home page
- Age-based content filtering
- Progress tracking
- Quiz completion badges
- Resource library
- Search functionality

**Benefits:**
- ✅ **Prevention**: Reduces harassment incidents
- ✅ **Awareness**: Students recognize harassment
- ✅ **Empowerment**: Victims know how to report
- ✅ **Deterrence**: Clear consequences prevent harassment
- ✅ **Education**: Builds empathy and digital citizenship
- ✅ **Support**: Comprehensive resources available
- ✅ **Cultural Sensitivity**: Addresses diverse patterns

---

### 🔐 Security & Privacy Features

#### Data Protection
- Encrypted data storage (production-ready)
- Role-based access control
- Audit trail for all actions
- Configurable data retention

#### Compliance
- FERPA considerations (student data protection)
- COPPA considerations (children's privacy)
- GDPR considerations (European data protection)

#### Ethical Design
- Web-only monitoring (no native app spying)
- Explicit consent required
- Transparent to users
- Counsellor oversight mandatory

---

### 🎨 User Interface Features

#### Design System
- Professional dark theme
- Severity-based color coding
- Modern typography (Inter font)
- Smooth animations and transitions
- Responsive layout

#### Navigation
- Sticky header with navigation
- Active page indicators
- WebSocket connection status
- User profile display

#### Accessibility
- Keyboard navigation support
- Clear visual hierarchy
- High contrast colors
- Readable font sizes

---

## 🔄 System Flow Diagrams

### Flow 1: Message Detection & Reporting

```
┌─────────────────────────────────────────────────────────────┐
│                    STUDENT SENDS MESSAGE                     │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              TEXT ANALYSIS ENGINE (NLP)                      │
│  • Keyword matching (50+ patterns)                          │
│  • Sentiment analysis                                        │
│  • Context evaluation                                        │
│  • Severity scoring (1-10)                                   │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
                 ┌─────────┐
                 │ Flagged? │
                 └────┬────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼ NO                        ▼ YES
┌───────────────┐          ┌────────────────────┐
│ Log & Monitor │          │ Severity >= 5?     │
└───────────────┘          └────────┬───────────┘
                                    │
                      ┌─────────────┴─────────────┐
                      │                           │
                      ▼ NO                        ▼ YES
              ┌───────────────┐          ┌────────────────────┐
              │ Log for Review│          │ CREATE REPORT      │
              └───────────────┘          │ • Generate ID      │
                                        │ • Collect evidence │
                                        │ • Add patterns     │
                                        │ • Recommendations  │
                                        └────────┬───────────┘
                                                 │
                                                 ▼
                                        ┌────────────────────┐
                                        │ CREATE ALERT       │
                                        │ • WebSocket notify │
                                        │ • Email (if 7+)    │
                                        │ • Dashboard update │
                                        └────────┬───────────┘
                                                 │
                                                 ▼
                                        ┌────────────────────┐
                                        │ COUNSELLOR NOTIFIED│
                                        └────────────────────┘
```

---

### Flow 2: Counsellor Workflow

```
┌─────────────────────────────────────────────────────────────┐
│              COUNSELLOR OPENS DASHBOARD                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   VIEW STATISTICS                            │
│  • Total reports                                            │
│  • Today's incidents                                         │
│  • Active alerts                                             │
│  • Severity distribution                                     │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
              ┌───────────────┐
              │ Alert Received?│
              └───────┬────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼ NO                        ▼ YES
┌───────────────────┐      ┌────────────────────────┐
│ Browse Reports    │      │ View Alert Details     │
│ • Filter by status│      │ • Severity level       │
│ • Search reports  │      │ • Incident type        │
└────────┬──────────┘      │ • Quick preview        │
         │                 └────────┬───────────────┘
         │                          │
         └──────────┬───────────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │ Click Report to View │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────────────────┐
         │     VIEW FULL REPORT              │
         │  • Report ID & timestamp          │
         │  • Participants                   │
         │  • Evidence (messages/images)     │
         │  • Detected patterns              │
         │  • Recommendations                │
         │  • Follow-up actions              │
         └──────────┬───────────────────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │ Take Action          │
         │ • Contact students   │
         │ • Contact parents    │
         │ • Document actions   │
         └──────────┬───────────┘
                    │
                    ▼
         ┌──────────────────────┐
         │ Update Report Status │
         │ • Mark as Reviewed   │
         │ • Mark as Resolved   │
         │ • Add notes          │
         └──────────────────────┘
```

---

### Flow 3: Real-Time Monitoring

```
┌─────────────────────────────────────────────────────────────┐
│         COUNSELLOR OPENS LIVE MONITORING VIEW                │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │ WebSocket Connection   │
         │ Established            │
         └────────┬───────────────┘
                  │
                  ▼
         ┌────────────────────────┐
         │ Start Simulation?      │
         └────────┬───────────────┘
                  │
    ┌─────────────┴─────────────┐
    │                           │
    ▼ YES                       ▼ NO
┌───────────────────┐    ┌──────────────────┐
│ Auto-generate     │    │ Manual Testing   │
│ Messages          │    │ • Select user    │
│ • Every 3 seconds │    │ • Type message   │
│ • Mix of content  │    │ • Send           │
└────────┬──────────┘    └────────┬─────────┘
         │                        │
         └────────────┬───────────┘
                      │
                      ▼
         ┌────────────────────────────┐
         │ Message Appears in Stream  │
         │ • Real-time display        │
         │ • Instant analysis         │
         └────────┬───────────────────┘
                  │
                  ▼
         ┌────────────────────────────┐
         │ Visual Indicators          │
         │ • Color-coded border       │
         │ • Severity badge           │
         │ • Detected patterns        │
         └────────┬───────────────────┘
                  │
                  ▼ (if flagged)
         ┌────────────────────────────┐
         │ Alert Created              │
         │ • WebSocket notification   │
         │ • Report generated         │
         │ • Dashboard updated        │
         └────────────────────────────┘
```

---

### Flow 4: Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Dashboard   │  │  Monitoring  │  │   Reports    │     │
│  │     Page     │  │     View     │  │     View     │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                 │                  │              │
│         └─────────────────┼──────────────────┘              │
│                           │                                 │
│  ┌────────────────────────┼────────────────────────┐       │
│  │         WebSocket Service (Real-time)           │       │
│  └────────────────────────┼────────────────────────┘       │
│                           │                                 │
│  ┌────────────────────────┼────────────────────────┐       │
│  │            API Service (HTTP)                   │       │
│  └────────────────────────┼────────────────────────┘       │
└────────────────────────────┼────────────────────────────────┘
                             │
                             │ HTTP/WebSocket
                             │
┌────────────────────────────┼────────────────────────────────┐
│                   BACKEND (Node.js + Express)               │
│                            │                                 │
│  ┌─────────────────────────▼──────────────────────────┐    │
│  │              Express Server + WebSocket             │    │
│  └─────────────────────────┬──────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────┼──────────────────────────┐    │
│  │                    SERVICES                         │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌────────────┐ │    │
│  │  │    Text     │  │   Image     │  │   Report   │ │    │
│  │  │  Analyzer   │  │  Analyzer   │  │ Generator  │ │    │
│  │  └─────────────┘  └─────────────┘  └────────────┘ │    │
│  │  ┌─────────────┐  ┌─────────────┐                 │    │
│  │  │   Alert     │  │    Mock     │                 │    │
│  │  │   System    │  │    Chat     │                 │    │
│  │  └─────────────┘  └─────────────┘                 │    │
│  └─────────────────────────┬──────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────▼──────────────────────────┐    │
│  │              DATABASE (JSON Files)                  │    │
│  │  • reports.json                                     │    │
│  │  • alerts.json                                      │    │
│  │  • users.json                                       │    │
│  │  • keywords.json                                    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 User Journeys

### Journey 1: First-Time Counsellor Login

1. **Open Application** → Dashboard loads
2. **See Overview** → Statistics show 0 incidents (fresh start)
3. **Navigate to Monitoring** → Click "Live Monitoring"
4. **Start Simulation** → Click "Start Simulation" button
5. **Watch Detection** → Messages appear, some get flagged
6. **See Alert** → Critical message triggers alert
7. **Check Reports** → Navigate to "Reports" tab
8. **View Details** → Click on generated report
9. **Review Evidence** → See messages, patterns, recommendations
10. **Take Action** → Mark as reviewed

---

### Journey 2: Responding to Critical Incident

1. **Alert Received** → WebSocket notification appears
2. **Dashboard Updates** → Active alerts count increases
3. **Click Alert** → View alert details
4. **Navigate to Report** → Click to see full report
5. **Review Evidence** → Read flagged messages
6. **Check Severity** → See severity 10/10 - Critical
7. **Read Recommendations** → "IMMEDIATE ACTION REQUIRED"
8. **Take Action** → Contact administration, parents
9. **Document** → Add notes to report
10. **Update Status** → Mark as reviewed, then resolved

---

### Journey 3: Testing the System

1. **Open Monitoring** → Navigate to Live Monitoring
2. **Select User** → Choose "Alex Johnson" from dropdown
3. **Type Test Message** → "You're stupid and ugly"
4. **Send Message** → Click Send button
5. **Watch Analysis** → Message appears with analysis
6. **See Flagging** → Orange border (medium severity)
7. **View Patterns** → See detected patterns displayed
8. **Try Critical** → Send "kill yourself"
9. **See Alert** → Red border, critical severity
10. **Check Report** → Report auto-generated in Reports tab

---

## 📊 Technical Specifications

### Backend Technologies
- **Runtime**: Node.js
- **Framework**: Express.js v5
- **WebSocket**: ws library
- **NLP**: compromise.js
- **Storage**: JSON files (production: PostgreSQL/MongoDB)

### Frontend Technologies
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: Vanilla CSS with CSS Variables
- **Real-time**: Native WebSocket API

### API Endpoints
- `GET /api/health` - Health check
- `POST /api/analyze/text` - Analyze text
- `POST /api/analyze/image` - Analyze image
- `GET /api/reports` - Get all reports
- `GET /api/reports/:id` - Get specific report
- `PATCH /api/reports/:id/status` - Update report status
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts/:id/acknowledge` - Acknowledge alert
- `GET /api/statistics` - Get dashboard stats
- `GET /api/chat/messages` - Get chat messages
- `POST /api/chat/messages` - Send message
- `POST /api/chat/simulation/start` - Start simulation
- `POST /api/chat/simulation/stop` - Stop simulation

---

## 🚀 Deployment Architecture

### Current (Development)
```
Local Machine
├── Backend Server (Port 3000)
├── Frontend Dev Server (Port 5173)
└── JSON File Storage
```

### Production (Recommended)
```
Cloud Infrastructure (AWS/Azure/GCP)
├── Backend (Docker Container)
│   ├── Node.js Application
│   ├── WebSocket Server
│   └── API Gateway
├── Frontend (Static Hosting)
│   ├── CDN Distribution
│   └── React Build
├── Database (Managed Service)
│   ├── PostgreSQL/MongoDB
│   └── Automated Backups
└── External Services
    ├── Google Vision API (Image Analysis)
    ├── SendGrid (Email Notifications)
    └── Auth0 (Authentication)
```

---

## 📈 Scalability Considerations

### Current Capacity
- **Messages/minute**: 100+
- **Concurrent users**: 10+
- **Reports storage**: 1000+
- **Real-time connections**: 50+

### Production Scaling
- **Load balancing**: Multiple backend instances
- **Database**: Horizontal scaling with sharding
- **WebSocket**: Redis pub/sub for multi-instance
- **CDN**: Global content delivery
- **Caching**: Redis for frequently accessed data

---

## 🎓 Educational Value

### Learning Outcomes
1. Real-time web applications with WebSocket
2. Natural Language Processing basics
3. React state management
4. RESTful API design
5. Full-stack development
6. Security and privacy considerations
7. User experience design

### Code Quality
- Modular architecture
- Separation of concerns
- Comprehensive comments
- Error handling
- Async/await patterns
- Consistent naming conventions

---

**This document provides a complete overview of all features and system flows in the Online Harassment Auto-Report Tool.**
