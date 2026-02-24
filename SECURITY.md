# Security Policy 🔒

## Overview

**SafeGuard** handles sensitive data about minors, school incidents, and anonymous victim reports. We take security extremely seriously. This document outlines our security practices, supported versions, and the responsible disclosure process.

---

## Supported Versions

| Version | Supported          | Notes |
|---------|--------------------|-------|
| 2.x     | ✅ Actively supported | Phase 2 — current |
| 1.x     | ⚠️ Security fixes only | Phase 1 — legacy |
| < 1.0   | ❌ Not supported    | Pre-release |

---

## Reporting a Vulnerability

**⚠️ IMPORTANT: Do NOT report security vulnerabilities through public GitHub issues.**

Because this platform handles data about minors and vulnerable students, public disclosure of security flaws could put real children at risk.

### How to Report

**Please use GitHub's Private Security Advisory feature** (preferred):
1. Go to the repository's **Security** tab
2. Click **"Report a vulnerability"**
3. Fill out the form with full details

**Alternatively**, email security details to:  
📧 `security@safeguard-edu.example.com` *(replace with real maintainer email)*

### What to Include

Please provide as much information as possible:
- **Type of vulnerability** (XSS, SQL Injection, IDOR, data exposure, etc.)
- **Location** (specific file, endpoint, component)
- **Steps to reproduce** (detailed, reproducible steps)
- **Proof of concept** (screenshots, code snippets, curl commands)
- **Impact assessment** (which data could be exposed? Who is at risk?)
- **Suggested fix** (optional, but very welcome)

---

## Response Timeline

| Milestone | Target Time |
|-----------|-------------|
| Acknowledgment of report | Within 48 hours |
| Initial severity assessment | Within 5 business days |
| Status update to reporter | Every 7 days |
| Patch development | Dependent on severity |
| Public disclosure | After patch released |

---

## Security Design Principles

SafeGuard is built with these security principles in mind:

### 🔐 Data Minimization
- Anonymous reports do **not** store IP addresses
- Student identifiers are pseudonymized where possible
- No third-party analytics that could leak student data

### 🗝️ Access Controls
- Role-based access: Students see only their own data
- Counselors see only students assigned to them
- No cross-school data access

### 🔒 Data Protection
- All sensitive JSON data should be encrypted at rest in production
- WebSocket connections should use WSS (TLS) in production
- Environment variables for all secrets (never hardcoded)

### 📋 Compliance
- **FERPA** (Family Educational Rights and Privacy Act)
- **COPPA** (Children's Online Privacy Protection Act — users under 13)
- **GDPR** (General Data Protection Regulation — EU schools)
- **DPDP** (Digital Personal Data Protection Act, 2023 — India)
- **PDPA** (Personal Data Protection Act — Indonesia/Korea)

---

## Known Limitations (Prototype)

This is a prototype/demonstration build. The following are **known** prototype limitations that should be addressed before production:

| Issue | Status | Production Fix |
|-------|--------|----------------|
| JSON file storage (no encryption) | ⚠️ Known | Migrate to PostgreSQL with encryption at rest |
| No JWT authentication | ⚠️ Known | Implement OAuth2/JWT auth |
| HTTP WebSocket (not WSS) | ⚠️ Known | TLS termination via reverse proxy |
| Mock email system | ⚠️ Known | Integrate SendGrid/AWS SES with SPF/DKIM |
| No rate limiting on API | ⚠️ Known | Add express-rate-limit middleware |
| No CSRF protection | ⚠️ Known | Implement CSRF tokens |

---

## Security Hall of Fame

We appreciate responsible disclosure. Reporters of valid vulnerabilities will be recognized here (with permission):

*No entries yet — be the first responsible reporter!*

---

## Bug Bounty

This is a community/educational project and does not currently offer monetary bug bounties. However, we commit to:
- Full credit in the Security Hall of Fame
- Acknowledgment in release notes
- A personal thank-you from the maintainers

---

*Protecting children's data is not optional — it is our core mission. Thank you for helping us do it right.*
