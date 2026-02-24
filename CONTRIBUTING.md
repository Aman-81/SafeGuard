# Contributing to SafeGuard 🛡️

Thank you for your interest in contributing to **SafeGuard** — the Online Harassment Auto-Report Tool for Schools. We welcome contributions from developers, educators, child safety advocates, and researchers.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Branch Strategy](#branch-strategy)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Testing Guidelines](#testing-guidelines)
- [Adding Multilingual Keywords](#adding-multilingual-keywords)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Enhancements](#suggesting-enhancements)
- [Community](#community)

---

## Code of Conduct

This project follows our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

---

## How Can I Contribute?

### 🐛 Bug Reports
- Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) template
- Include steps to reproduce
- Provide screenshots/logs where possible

### 💡 Feature Requests
- Use the [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) template
- Describe the problem it solves
- Explain expected behavior

### 🌍 Multilingual Keyword Contributions
One of our highest priorities! You can help by:
- Adding keywords in your native language
- Reviewing existing translations for accuracy
- Adding culturally-relevant harassment patterns

### 🧪 Testing
- Write unit tests for new features
- Test multilingual detection accuracy
- Cross-browser compatibility testing

### 📚 Documentation
- Improve existing documentation
- Translate documentation to other languages
- Create tutorials and guides

---

## Development Setup

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git**

### Fork & Clone
```bash
# 1. Fork the repo on GitHub, then clone your fork:
git clone https://github.com/YOUR-USERNAME/SafeGuard.git
cd SafeGuard

# 2. Add upstream remote
git remote add upstream https://github.com/Aman-81/SafeGuard.git
```

### Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Run Locally
```bash
# Terminal 1: Start backend
cd backend
npm start          # http://localhost:3000

# Terminal 2: Start frontend
cd frontend
npm run dev        # http://localhost:5173
```

### Environment Variables
Copy the example env file and configure:
```bash
cp backend/.env.example backend/.env
```

---

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code |
| `develop` | Integration branch |
| `feature/xxx` | New features |
| `fix/xxx` | Bug fixes |
| `docs/xxx` | Documentation only |
| `lang/xxx` | Multilingual additions |

```bash
# Create a feature branch from develop
git checkout develop
git pull upstream develop
git checkout -b feature/your-feature-name
```

---

## Pull Request Process

1. **Sync your fork** before starting work:
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

2. **Keep PRs focused** — one feature/fix per PR

3. **Write descriptive commits**:
   ```
   feat: add Korean cultural harassment patterns
   fix: language detection for Bengali mixed scripts
   docs: update API endpoint documentation
   lang: add 50 Indonesian workplace harassment keywords
   ```

4. **Fill in the PR template** completely

5. **Pass all checks**:
   - Lint passes
   - Tests pass
   - No merge conflicts

6. **Request review** from at least one maintainer

7. **Do not merge your own PR** — wait for maintainer approval

---

## Style Guidelines

### JavaScript / Node.js
- Use **ES6+** syntax
- Use `const` and `let` (never `var`)
- Use `async/await` over promise chains
- 2-space indentation
- Single quotes for strings

```js
// ✅ Good
const analyzeText = async (text, language) => {
  const result = await textAnalyzer.analyze(text);
  return { score: result.severity, language };
};

// ❌ Bad
var analyzeText = function(text, language) {
  return textAnalyzer.analyze(text).then(function(result) {
    return { score: result.severity, language: language };
  });
}
```

### React / JSX
- Functional components with hooks
- Descriptive component and prop names
- PropTypes or JSDoc for all props

### File Naming
- Components: `PascalCase.jsx`
- Utilities: `camelCase.js`
- Tests: `*.test.js`
- JSON data: `snake_case.json`

---

## Testing Guidelines

```bash
# Run backend tests
cd backend
npm test

# Run multilingual detection tests
node test_multilingual.js
node test_cases_multilingual.js
```

When adding new keywords:
1. Add a test case in `test_cases_multilingual.js`
2. Verify it's detected correctly
3. Verify non-harassment text doesn't trigger false positives

---

## Adding Multilingual Keywords

Keywords live in `backend/data/keywords/`:

```json
// Example: backend/data/keywords/your_language_keywords.json
{
  "language": "French",
  "code": "fra",
  "keywords": {
    "direct_insults": ["word1", "word2"],
    "threats": ["phrase1"],
    "social_exclusion": ["expression1"]
  },
  "cultural_patterns": [
    {
      "name": "pattern_name",
      "description": "What this pattern represents",
      "keywords": ["trigger1", "trigger2"],
      "severity_modifier": 1.2
    }
  ]
}
```

**Guidelines for keyword submissions:**
- Include **transliterations** where applicable (e.g., Romanized versions of Hindi/Japanese)
- Mark keywords with their **severity level** (low/medium/high/critical)
- Provide **cultural context** in comments or PR description
- Do NOT use profanity in commit messages or PR descriptions — use `[KEYWORD]` placeholders

---

## Reporting Bugs

**Security bugs?** → See [SECURITY.md](SECURITY.md). Do NOT create a public issue.

For regular bugs:
1. Check [existing issues](../../issues) to avoid duplicates
2. Use the Bug Report template
3. Include:
   - OS and Node.js version
   - Browser (for frontend issues)
   - Steps to reproduce
   - Expected vs actual behavior
   - Relevant logs

---

## Suggesting Enhancements

1. Check the [roadmap](README.md#-future-enhancements)
2. Search existing feature requests
3. Use the Feature Request template
4. Explain the **problem** you're solving, not just the solution

---

## Community

- 💬 **Discussions**: Use GitHub Discussions for questions and ideas
- 🐛 **Issues**: Bug reports and feature requests
- 📧 **Email**: For sensitive matters (privacy/security)

---

## Recognition

Contributors are recognized in:
- The project `CONTRIBUTORS.md` file
- Release notes
- README acknowledgments section

**Thank you for helping make digital spaces safer for students! 🌍❤️**
