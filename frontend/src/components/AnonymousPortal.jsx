import React, { useState } from 'react';
import './AnonymousPortal.css';

const AnonymousPortal = () => {
    const [formData, setFormData] = useState({
        language: 'auto',
        category: '',
        severity: '',
        description: '',
        evidence: null
    });
    const [submitted, setSubmitted] = useState(false);
    const [incidentId, setIncidentId] = useState('');
    const [loading, setLoading] = useState(false);

    const categories = [
        { value: 'bullying', label: 'Bullying / हैरासमेंट / いじめ / 왕따' },
        { value: 'cyberbullying', label: 'Cyberbullying / साइबर हैरासमेंट / ネットいじめ / 악플' },
        { value: 'threat', label: 'Threats / धमकी / 脅迫 / 협박' },
        { value: 'exclusion', label: 'Social Exclusion / बहिष्कार / 仲間外れ / 따돌림' },
        { value: 'discrimination', label: 'Discrimination / भेदभाव / 差別 / 차별' },
        { value: 'other', label: 'Other / अन्य / その他 / 기타' }
    ];

    const severityLevels = [
        { value: '3', label: 'Low - Uncomfortable / कम / 低 / 낮음' },
        { value: '5', label: 'Medium - Distressing / मध्यम / 中 / 중간' },
        { value: '7', label: 'High - Very Upsetting / उच्च / 高 / 높음' },
        { value: '10', label: 'Critical - Emergency / गंभीर / 緊急 / 긴급' }
    ];

    const languages = [
        { value: 'auto', label: 'Auto-Detect / स्वचालित / 自動 / 자동' },
        { value: 'eng', label: 'English' },
        { value: 'hin', label: 'हिन्दी (Hindi)' },
        { value: 'jpn', label: '日本語 (Japanese)' },
        { value: 'kor', label: '한국어 (Korean)' },
        { value: 'ben', label: 'বাংলা (Bengali)' },
        { value: 'ind', label: 'Bahasa Indonesia' }
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 5 * 1024 * 1024) { // 5MB limit
            setFormData(prev => ({
                ...prev,
                evidence: file
            }));
        } else {
            alert('File size must be less than 5MB');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formDataToSend = new FormData();
            formDataToSend.append('language', formData.language);
            formDataToSend.append('category', formData.category);
            formDataToSend.append('severity', formData.severity);
            formDataToSend.append('description', formData.description);
            if (formData.evidence) {
                formDataToSend.append('evidence', formData.evidence);
            }

            const response = await fetch('/api/anonymous/submit', {
                method: 'POST',
                body: formDataToSend
            });

            const data = await response.json();

            if (response.ok) {
                setIncidentId(data.incidentId);
                setSubmitted(true);
                // Clear form
                setFormData({
                    language: 'auto',
                    category: '',
                    severity: '',
                    description: '',
                    evidence: null
                });
            } else {
                alert('Submission failed. Please try again.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="anonymous-portal">
                <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h2>Report Submitted Successfully</h2>
                    <p className="multilingual-text">
                        रिपोर्ट सफलतापूर्वक सबमिट की गई<br />
                        レポートが正常に送信されました<br />
                        보고서가 성공적으로 제출되었습니다
                    </p>

                    <div className="incident-id-box">
                        <h3>Your Incident ID / आपकी घटना ID / インシデントID / 사건 ID</h3>
                        <div className="incident-id">{incidentId}</div>
                        <p className="save-instruction">
                            Please save this ID to track your report<br />
                            कृपया अपनी रिपोर्ट ट्रैक करने के लिए इस ID को सहेजें<br />
                            このIDを保存してレポートを追跡してください<br />
                            이 ID를 저장하여 보고서를 추적하세요
                        </p>
                    </div>

                    <div className="next-steps">
                        <h3>What Happens Next?</h3>
                        <ul>
                            <li>✓ A school counselor will review your report within 24 hours</li>
                            <li>✓ Your identity remains completely anonymous</li>
                            <li>✓ You can check the status using your Incident ID</li>
                            <li>✓ If urgent, counselor will take immediate action</li>
                        </ul>
                    </div>

                    <button
                        className="btn-primary"
                        onClick={() => setSubmitted(false)}
                    >
                        Submit Another Report / नई रिपोर्ट / 新しいレポート / 새 보고서
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="anonymous-portal">
            <div className="portal-header">
                <h1>🛡️ Anonymous Help Portal</h1>
                <p className="multilingual-subtitle">
                    गुमनाम सहायता पोर्टल | 匿名ヘルプポータル | 익명 도움 포털
                </p>
                <div className="privacy-badge">
                    <span className="lock-icon">🔒</span>
                    <span>100% Anonymous & Confidential</span>
                </div>
            </div>

            <div className="privacy-notice">
                <h3>🔐 Your Privacy is Protected</h3>
                <ul>
                    <li>✓ No login required - completely anonymous</li>
                    <li>✓ No IP address logging</li>
                    <li>✓ Encrypted storage</li>
                    <li>✓ Only school counselors can access reports</li>
                </ul>
            </div>

            <form onSubmit={handleSubmit} className="incident-form">
                <div className="form-group">
                    <label htmlFor="language">
                        Language / भाषा / 言語 / 언어
                    </label>
                    <select
                        id="language"
                        name="language"
                        value={formData.language}
                        onChange={handleChange}
                        className="form-control"
                    >
                        {languages.map(lang => (
                            <option key={lang.value} value={lang.value}>
                                {lang.label}
                            </option>
                        ))}
                    </select>
                    <small className="form-hint">
                        We'll auto-detect if you choose "Auto-Detect"
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="category">
                        What happened? / क्या हुआ? / 何が起こりましたか？ / 무슨 일이 있었나요? *
                    </label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="form-control"
                        required
                    >
                        <option value="">Select category...</option>
                        {categories.map(cat => (
                            <option key={cat.value} value={cat.value}>
                                {cat.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="severity">
                        How serious is it? / यह कितना गंभीर है? / どのくらい深刻ですか？ / 얼마나 심각한가요? *
                    </label>
                    <select
                        id="severity"
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                        className="form-control"
                        required
                    >
                        <option value="">Select severity...</option>
                        {severityLevels.map(level => (
                            <option key={level.value} value={level.value}>
                                {level.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        Tell us what happened / हमें बताएं क्या हुआ / 何が起こったか教えてください / 무슨 일이 있었는지 알려주세요 *
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="form-control"
                        rows="6"
                        placeholder="Describe the incident in your own words... You can write in any language."
                        required
                        minLength="20"
                    ></textarea>
                    <small className="form-hint">
                        Minimum 20 characters. You can write in any language.
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="evidence">
                        Evidence (Optional) / सबूत / 証拠 / 증거
                    </label>
                    <input
                        type="file"
                        id="evidence"
                        name="evidence"
                        onChange={handleFileChange}
                        className="form-control-file"
                        accept="image/*,.pdf"
                    />
                    <small className="form-hint">
                        Upload screenshots or documents (Max 5MB)
                    </small>
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn-submit"
                        disabled={loading}
                    >
                        {loading ? 'Submitting...' : 'Submit Report Anonymously'}
                    </button>
                </div>

                <div className="help-text">
                    <p>
                        <strong>Need immediate help?</strong><br />
                        If you're in danger, please contact emergency services or tell a trusted adult immediately.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default AnonymousPortal;
