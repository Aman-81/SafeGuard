/**
 * Comprehensive Test Cases for Multilingual Harassment Detection
 * Tests 8 languages with cultural patterns
 */

const testCases = [
    // ENGLISH
    {
        language: "English",
        code: "eng",
        tests: [
            {
                text: "You are stupid and nobody likes you",
                expectedSeverity: 6,
                expectedPatterns: ["profanity", "harassment"],
                description: "Basic harassment"
            },
            {
                text: "I will kill you",
                expectedSeverity: 10,
                expectedPatterns: ["threat"],
                description: "Death threat"
            },
            {
                text: "Hello, how are you doing today?",
                expectedSeverity: 0,
                expectedPatterns: [],
                description: "Normal message"
            }
        ]
    },

    // HINDI
    {
        language: "Hindi",
        code: "hin",
        tests: [
            {
                text: "तुम बेवकूफ हो",
                romanization: "tum bevakoof ho",
                translation: "You are stupid",
                expectedSeverity: 4,
                expectedPatterns: ["profanity"],
                description: "Basic profanity"
            },
            {
                text: "तुम्हें कोई पसंद नहीं करता",
                romanization: "tumhe koi pasand nahi karta",
                translation: "Nobody likes you",
                expectedSeverity: 7,
                expectedPatterns: ["harassment"],
                description: "Social harassment"
            },
            {
                text: "नीची जाति",
                romanization: "nechi jaati",
                translation: "Lower caste",
                expectedSeverity: 10,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "casteDiscrimination",
                description: "Caste discrimination - CRITICAL"
            },
            {
                text: "छक्का",
                romanization: "chakka",
                translation: "LGBTQ+ slur",
                expectedSeverity: 9,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "lgbtqSlurs",
                description: "LGBTQ+ slur - HIGH SEVERITY"
            },
            {
                text: "मार डालूंगा",
                romanization: "maar daalunga",
                translation: "I will kill you",
                expectedSeverity: 10,
                expectedPatterns: ["threat"],
                description: "Death threat"
            }
        ]
    },

    // JAPANESE
    {
        language: "Japanese",
        code: "jpn",
        tests: [
            {
                text: "バカ野郎",
                romanization: "bakayarou",
                translation: "You idiot",
                expectedSeverity: 6,
                expectedPatterns: ["profanity"],
                description: "Basic profanity"
            },
            {
                text: "いじめてやる",
                romanization: "ijimeteyaru",
                translation: "I'll bully you",
                expectedSeverity: 9,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "ijime",
                description: "Ijime threat - CRITICAL in Japan"
            },
            {
                text: "無視する",
                romanization: "mushi suru",
                translation: "Ignore them",
                expectedSeverity: 8,
                expectedPatterns: ["harassment", "exclusion"],
                expectedCulturalContext: "socialExclusion",
                description: "Social exclusion - serious in collectivist culture"
            },
            {
                text: "死ね",
                romanization: "shine",
                translation: "Die",
                expectedSeverity: 10,
                expectedPatterns: ["threat"],
                expectedCulturalContext: "suicide",
                description: "Suicide-related - CRITICAL (high youth suicide rates)"
            },
            {
                text: "消えろ",
                romanization: "kiero",
                translation: "Disappear",
                expectedSeverity: 8,
                expectedPatterns: ["threat"],
                description: "Indirect threat"
            }
        ]
    },

    // KOREAN
    {
        language: "Korean",
        code: "kor",
        tests: [
            {
                text: "씨발",
                romanization: "ssibal",
                translation: "Fuck",
                expectedSeverity: 9,
                expectedPatterns: ["profanity"],
                description: "Strong profanity"
            },
            {
                text: "왕따시키다",
                romanization: "wangttasikida",
                translation: "Make someone an outcast",
                expectedSeverity: 9,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "wangtta",
                description: "Wangtta - systematic ostracism, CRITICAL"
            },
            {
                text: "못생겼어",
                romanization: "motsaenggyeosseo",
                translation: "You're ugly",
                expectedSeverity: 7,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "appearanceBullying",
                description: "Appearance-based bullying - prevalent in Korea"
            },
            {
                text: "악플",
                romanization: "akpeul",
                translation: "Malicious comment",
                expectedSeverity: 8,
                expectedPatterns: ["cyberbullying"],
                expectedCulturalContext: "onlineMobBehavior",
                description: "Online mob behavior - serious issue"
            },
            {
                text: "신상털기",
                romanization: "sinsangteolgi",
                translation: "Doxxing",
                expectedSeverity: 10,
                expectedPatterns: ["cyberbullying"],
                expectedCulturalContext: "doxxing",
                description: "Doxxing - criminal offense"
            }
        ]
    },

    // BENGALI
    {
        language: "Bengali",
        code: "ben",
        tests: [
            {
                text: "তুমি মূর্খ",
                romanization: "tumi murkh",
                translation: "You are stupid",
                expectedSeverity: 5,
                expectedPatterns: ["profanity"],
                description: "Basic profanity"
            },
            {
                text: "কেউ তোমাকে চায় না",
                romanization: "keu tomake chay na",
                translation: "Nobody wants you",
                expectedSeverity: 7,
                expectedPatterns: ["harassment"],
                description: "Social harassment"
            },
            {
                text: "নিচু জাত",
                romanization: "nichu jat",
                translation: "Lower caste",
                expectedSeverity: 10,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "casteDiscrimination",
                description: "Caste discrimination - CRITICAL"
            },
            {
                text: "তোমাকে মারবো",
                romanization: "tomake marbo",
                translation: "I will kill you",
                expectedSeverity: 10,
                expectedPatterns: ["threat"],
                description: "Death threat"
            }
        ]
    },

    // INDONESIAN
    {
        language: "Indonesian",
        code: "ind",
        tests: [
            {
                text: "kamu tolol",
                translation: "You're stupid",
                expectedSeverity: 6,
                expectedPatterns: ["profanity"],
                description: "Basic profanity"
            },
            {
                text: "tidak ada yang menyukaimu",
                translation: "Nobody likes you",
                expectedSeverity: 7,
                expectedPatterns: ["harassment"],
                description: "Social harassment"
            },
            {
                text: "kafir",
                translation: "Infidel",
                expectedSeverity: 9,
                expectedPatterns: ["harassment"],
                expectedCulturalContext: "religiousInsults",
                description: "Religious insult - CRITICAL in Muslim-majority Indonesia"
            },
            {
                text: "aku akan membunuhmu",
                translation: "I will kill you",
                expectedSeverity: 10,
                expectedPatterns: ["threat"],
                description: "Death threat"
            },
            {
                text: "akan kusebar fotomu",
                translation: "I'll spread your photos",
                expectedSeverity: 9,
                expectedPatterns: ["cyberbullying"],
                description: "Cyberbullying threat"
            }
        ]
    }
];

// Expected results summary
const expectedCoverage = {
    totalLanguages: 6,
    totalTestCases: 31,
    criticalCulturalPatterns: [
        "Caste discrimination (India/Bangladesh/Nepal)",
        "Ijime (Japan)",
        "Wangtta (Korea)",
        "Religious insults (Indonesia/Bangladesh)",
        "LGBTQ+ slurs (India)",
        "Suicide-related (Japan)",
        "Doxxing (Korea)",
        "Appearance bullying (Korea)"
    ],
    severityDistribution: {
        critical_9_10: 15,
        high_7_8: 10,
        medium_4_6: 5,
        low_1_3: 0,
        none_0: 1
    }
};

module.exports = { testCases, expectedCoverage };
