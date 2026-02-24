# Changelog

All notable changes to the **SafeGuard** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Google Vision API integration for real image analysis
- PostgreSQL / MongoDB migration from JSON file storage
- JWT-based authentication and authorization
- Email notifications via SendGrid
- Native mobile app for counselors
- Browser extension for real-time classroom monitoring
- Tamil, French, Spanish language support

---

## [2.1.0] - 2024-12-14

### Added
- **Spam Prevention System**: Tracks report frequency per student with configurable limits (default: 9 reports per 15 days)
- **Student Awareness & Education System**: Age-appropriate content for 3 age groups (6-10, 11-14, 15-18)
  - Harassment recognition guides
  - Victim support resources
  - Empathy and prevention education
  - Real-life anonymized case studies
  - Interactive safety quizzes
- **Counselor Override**: Counselors can manually unblock spam-flagged students
- **Counselor Data Fallbacks**: All portal sections now show data even without live incidents

### Fixed
- Student profile "not found" issue when no incidents exist — now shows proper empty state with helpful guidance
- Counselor portal filter now correctly shows only students assigned to the current counselor
- Phase Tracker and Features documentation updated to reflect all implemented features

---

## [2.0.0] - 2024-12-12

### Added — Phase 2
- **Anonymous Student Help Portal**: Multi-language submission form, 6 incident categories, severity self-assessment (4 levels), file upload for evidence (5MB limit), auto-generated incident tracking IDs
- **Trend Analytics Dashboard**: Time-series graphs (daily/weekly/monthly), language distribution pie chart, category breakdown bar chart, severity heatmap, cultural pattern frequency display, top keywords (anonymized), JSON report export
- **Critical Alert System**: Immediate escalation for anonymous reports with high-severity self-assessment
- **Student Home Page**: Role-appropriate landing page for the student portal
- **Counselor Directory**: Students can browse and contact counselors securely

### Changed
- Routing restructured to support Dual Portal System (Student vs Counselor)
- Dashboard split into role-specific views

---

## [1.0.0] - 2024-12-10

### Added — Phase 1 (Initial Release)
- **Core Express Server** with REST API and WebSocket support
- **Text Analysis Engine**: Keyword matching + NLP sentiment scoring (severity 1-10)
- **Multilingual Detection Engine**: 6 languages — English, Hindi, Japanese, Korean, Bengali, Indonesian
  - 912+ total keywords across all languages
  - 95%+ detection accuracy for texts > 20 characters
  - Romanization support for non-Latin scripts
- **Language Detector**: Auto-identification using `franc` library (18+ languages)
- **Cultural Harassment Pattern Detection**: 11 cultural patterns
  - Caste discrimination (India/Bangladesh)
  - Religious insults (India/Bangladesh/Indonesia)
  - Ijime — systematic bullying (Japan)
  - Wangtta — systematic ostracism (Korea)
  - Colorism (India/Bangladesh)
  - LGBTQ+ slurs (India)
  - Appearance bullying (Korea)
  - Online mob behavior (Korea)
  - Islamic sensitivity violations (Indonesia)
  - Social exclusion (Japan)
  - Academic pressure harassment (Korea)
- **Cultural Severity Calibration**: Severity scores adjusted per cultural context
- **Image Analysis**: Mock analyzer with production-ready structure for Google Vision API
- **Automated Report Generation**: Standardized incident reports with severity, recommendations, follow-up plans
- **Alert System**: Real-time WebSocket alerts + email notifications for severity 7+
- **Counselor Dashboard**: Statistics, incident feed, student management, reports management
- **Live Monitoring View**: Chat simulation with real-time analysis
- **Windows Startup Script**: `start.bat` for one-click launch
- **JSON File Storage**: Lightweight persistence layer (reports, alerts, students, incidents)
- **Multilingual Keywords Database**:
  - `hindi_keywords.json` — 212 keywords
  - `japanese_keywords.json` — 205 keywords
  - `korean_keywords.json` — 198 keywords
  - `bengali_keywords.json` — 152 keywords
  - `indonesian_keywords.json` — 145 keywords

---

[Unreleased]: https://github.com/Aman-81/SafeGuard/compare/v2.1.0...HEAD
[2.1.0]: https://github.com/Aman-81/SafeGuard/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/Aman-81/SafeGuard/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/Aman-81/SafeGuard/releases/tag/v1.0.0
