import { Link } from 'react-router-dom'

function StudentHomePage({ ageGroup = 'all' }) {
    // Map of all awareness images with proper paths
    const images = {
        kids: {
            main: '/images/awareness/kids_awareness_cartoon_1765680863797.png',
            kindness: '/images/awareness/kids_kindness_online_1765681528808.png',
            tellAdult: '/images/awareness/kids_tell_adult_1765681546303.png'
        },
        teens: {
            main: '/images/awareness/teens_awareness_social_1765680887077.png',
            thinkPost: '/images/awareness/teens_think_before_post_1765681567724.png',
            support: '/images/awareness/teens_support_friends_1765681590293.png'
        },
        adults: {
            main: '/images/awareness/adults_awareness_guide_1765680907196.png',
            wellbeing: '/images/awareness/adults_digital_wellbeing_1765681608622.png',
            monitor: '/images/awareness/adults_monitor_support_1765681627995.png'
        }
    }

    const showKids = ageGroup === 'all' || ageGroup === 'kid'
    const showTeens = ageGroup === 'all' || ageGroup === 'teen'
    const showAdults = ageGroup === 'all' || ageGroup === 'adult'

    return (
        <div className="student-home">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">🛡️ Stay Safe Online</h1>
                        <p className="hero-subtitle">
                            {ageGroup === 'kid' && 'Learn how to be a good friend online!'}
                            {ageGroup === 'teen' && 'Navigate social media safely and confidently'}
                            {ageGroup === 'adult' && 'Resources to protect and support your child'}
                            {ageGroup === 'all' && 'Learn how to be kind, stay safe, and get help when you need it'}
                        </p>
                    </div>
                </div>
            </section>

            <div className="container awareness-content">
                {/* Kids Section */}
                {showKids && (
                    <section className="awareness-section kids-section">
                        <div className="section-header">
                            <h2 className="section-title">🎨 For Kids (Elementary School)</h2>
                            <p className="section-subtitle">Being a good friend online</p>
                        </div>

                        {/* Main Kids Card */}
                        <div className="content-card">
                            <div className="image-container">
                                <img
                                    src={images.kids.main}
                                    alt="Kids being kind online"
                                    className="awareness-image"
                                />
                            </div>
                            <div className="content-text">
                                <h3>Remember These Rules! 🌟</h3>
                                <ul className="tips-list">
                                    <li>✅ Always be nice to others online</li>
                                    <li>✅ If someone is mean, tell a teacher or parent</li>
                                    <li>✅ Don't share your password with anyone</li>
                                    <li>✅ Think before you type - would you say it in person?</li>
                                    <li>✅ If something makes you feel bad, it's okay to ask for help</li>
                                </ul>
                                <div className="action-buttons">
                                    <Link to="/counselors" className="btn btn-primary">
                                        Talk to a Counselor
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Additional Kids Cards */}
                        <div className="awareness-grid">
                            <div className="awareness-card">
                                <img src={images.kids.kindness} alt="Spread kindness online" className="card-image" />
                                <h4>Spread Kindness! 💚</h4>
                                <p>Use kind words and make others smile online, just like you do in person!</p>
                            </div>
                            <div className="awareness-card">
                                <img src={images.kids.tellAdult} alt="Tell a grown-up" className="card-image" />
                                <h4>Tell a Grown-Up 👨‍👩‍👧</h4>
                                <p>If something online makes you feel scared or sad, tell a parent or teacher right away!</p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Teens Section */}
                {showTeens && (
                    <section className="awareness-section teens-section">
                        <div className="section-header">
                            <h2 className="section-title">📱 For Teens (Middle & High School)</h2>
                            <p className="section-subtitle">Navigate social media safely</p>
                        </div>

                        {/* Main Teens Card */}
                        <div className="content-card reverse">
                            <div className="content-text">
                                <h3>Think Before You Post 💭</h3>
                                <ul className="tips-list">
                                    <li>⚠️ Words can hurt - even online</li>
                                    <li>⚠️ Screenshots last forever</li>
                                    <li>⚠️ Don't participate in group bullying</li>
                                    <li>⚠️ Block and report harmful accounts</li>
                                    <li>⚠️ You're not alone - reach out for help</li>
                                </ul>
                                <div className="warning-box">
                                    <strong>🚨 If you're being cyberbullied:</strong>
                                    <p>Don't respond. Save evidence. Tell a trusted adult. Contact a counselor.</p>
                                </div>
                                <div className="action-buttons">
                                    <Link to="/counselors" className="btn btn-primary">
                                        Get Help Now
                                    </Link>
                                    <Link to="/portal" className="btn btn-outline">
                                        Report Anonymously
                                    </Link>
                                </div>
                            </div>
                            <div className="image-container">
                                <img
                                    src={images.teens.main}
                                    alt="Teens and social media awareness"
                                    className="awareness-image"
                                />
                            </div>
                        </div>

                        {/* Additional Teens Cards */}
                        <div className="awareness-grid">
                            <div className="awareness-card">
                                <img src={images.teens.thinkPost} alt="Think before you post" className="card-image" />
                                <h4>Your Digital Footprint 👣</h4>
                                <p>Everything you post online can last forever. Think carefully before sharing!</p>
                            </div>
                            <div className="awareness-card">
                                <img src={images.teens.support} alt="Support your friends" className="card-image" />
                                <h4>Be an Upstander 🦸</h4>
                                <p>Stand up for your friends. Don't be a bystander when someone needs help!</p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Adults/Parents Section */}
                {showAdults && (
                    <section className="awareness-section adults-section">
                        <div className="section-header">
                            <h2 className="section-title">👨‍👩‍👧 For Parents & Adults</h2>
                            <p className="section-subtitle">How to support and protect your child</p>
                        </div>

                        {/* Main Adults Card */}
                        <div className="content-card">
                            <div className="image-container">
                                <img
                                    src={images.adults.main}
                                    alt="Parent and teen discussing online safety"
                                    className="awareness-image"
                                />
                            </div>
                            <div className="content-text">
                                <h3>Warning Signs to Watch For 🔍</h3>
                                <ul className="tips-list">
                                    <li>📉 Sudden withdrawal from social activities</li>
                                    <li>📉 Avoiding phone or computer use</li>
                                    <li>📉 Changes in mood or behavior</li>
                                    <li>📉 Declining grades or school avoidance</li>
                                    <li>📉 Sleep problems or loss of appetite</li>
                                </ul>
                                <div className="info-box">
                                    <strong>💡 How to Help:</strong>
                                    <p>Keep communication open. Don't blame your child. Document evidence. Contact school counselors. Report serious threats to authorities.</p>
                                </div>
                                <div className="action-buttons">
                                    <Link to="/counselors" className="btn btn-primary">
                                        Contact School Counselor
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Additional Adults Cards */}
                        <div className="awareness-grid">
                            <div className="awareness-card">
                                <img src={images.adults.wellbeing} alt="Digital wellbeing" className="card-image" />
                                <h4>Open Communication 💬</h4>
                                <p>Create a safe space for your child to talk about their online experiences without fear of punishment.</p>
                            </div>
                            <div className="awareness-card">
                                <img src={images.adults.monitor} alt="Monitor with trust" className="card-image" />
                                <h4>Balance & Trust ⚖️</h4>
                                <p>Monitor your child's online activity while respecting their privacy and building trust.</p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Emergency Resources */}
                <section className="emergency-section">
                    <div className="emergency-card">
                        <h3>🆘 Need Immediate Help?</h3>
                        <div className="emergency-grid">
                            <div className="emergency-item">
                                <span className="emergency-icon">📞</span>
                                <div>
                                    <strong>Crisis Hotline</strong>
                                    <p>1-800-273-8255</p>
                                </div>
                            </div>
                            <div className="emergency-item">
                                <span className="emergency-icon">💬</span>
                                <div>
                                    <strong>Text Support</strong>
                                    <p>Text "HELLO" to 741741</p>
                                </div>
                            </div>
                            <div className="emergency-item">
                                <span className="emergency-icon">🏫</span>
                                <div>
                                    <strong>School Counselor</strong>
                                    <Link to="/counselors">View Directory</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <style jsx>{`
                .student-home {
                    min-height: 100vh;
                }

                .hero-section {
                    background: var(--gradient-primary);
                    padding: var(--spacing-2xl) 0;
                    text-align: center;
                    margin-bottom: var(--spacing-2xl);
                }

                .hero-title {
                    font-size: 3rem;
                    font-weight: 800;
                    color: white;
                    margin: 0 0 var(--spacing-md) 0;
                    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
                }

                .hero-subtitle {
                    font-size: var(--font-size-xl);
                    color: rgba(255, 255, 255, 0.9);
                    margin: 0;
                }

                .awareness-content {
                    max-width: 1200px;
                    padding-bottom: var(--spacing-2xl);
                }

                .awareness-section {
                    margin-bottom: var(--spacing-2xl);
                }

                .section-header {
                    text-align: center;
                    margin-bottom: var(--spacing-xl);
                }

                .section-title {
                    font-size: var(--font-size-2xl);
                    font-weight: 700;
                    margin: 0 0 var(--spacing-sm) 0;
                }

                .section-subtitle {
                    font-size: var(--font-size-lg);
                    color: var(--color-text-muted);
                    margin: 0;
                }

                .content-card {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-xl);
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-xl);
                    box-shadow: var(--shadow-lg);
                    margin-bottom: var(--spacing-xl);
                }

                .content-card.reverse {
                    grid-template-columns: 1fr 1fr;
                }

                .content-card.reverse .content-text {
                    order: 1;
                }

                .content-card.reverse .image-container {
                    order: 2;
                }

                .image-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .awareness-image {
                    width: 100%;
                    height: auto;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-md);
                }

                .content-text h3 {
                    font-size: var(--font-size-xl);
                    margin: 0 0 var(--spacing-lg) 0;
                }

                .tips-list {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 var(--spacing-lg) 0;
                }

                .tips-list li {
                    padding: var(--spacing-sm) 0;
                    font-size: var(--font-size-base);
                    line-height: 1.6;
                }

                .warning-box, .info-box {
                    padding: var(--spacing-md);
                    border-radius: var(--radius-md);
                    margin: var(--spacing-lg) 0;
                }

                .warning-box {
                    background: rgba(239, 68, 68, 0.1);
                    border-left: 4px solid var(--color-danger);
                }

                .info-box {
                    background: rgba(59, 130, 246, 0.1);
                    border-left: 4px solid var(--color-primary);
                }

                .warning-box strong, .info-box strong {
                    display: block;
                    margin-bottom: var(--spacing-sm);
                }

                .warning-box p, .info-box p {
                    margin: 0;
                    font-size: var(--font-size-sm);
                }

                .action-buttons {
                    display: flex;
                    gap: var(--spacing-md);
                    flex-wrap: wrap;
                }

                .awareness-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: var(--spacing-lg);
                    margin-top: var(--spacing-xl);
                }

                .awareness-card {
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: var(--spacing-lg);
                    text-align: center;
                    transition: all var(--transition-fast);
                }

                .awareness-card:hover {
                    transform: translateY(-4px);
                    box-shadow: var(--shadow-lg);
                }

                .card-image {
                    width: 100%;
                    height: 200px;
                    object-fit: cover;
                    border-radius: var(--radius-md);
                    margin-bottom: var(--spacing-md);
                }

                .awareness-card h4 {
                    font-size: var(--font-size-lg);
                    margin: 0 0 var(--spacing-sm) 0;
                }

                .awareness-card p {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin: 0;
                }

                .emergency-section {
                    margin-top: var(--spacing-2xl);
                }

                .emergency-card {
                    background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
                    padding: var(--spacing-xl);
                    border-radius: var(--radius-lg);
                    text-align: center;
                    color: white;
                }

                .emergency-card h3 {
                    font-size: var(--font-size-2xl);
                    margin: 0 0 var(--spacing-xl) 0;
                }

                .emergency-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: var(--spacing-lg);
                }

                .emergency-item {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-md);
                    background: rgba(255, 255, 255, 0.1);
                    padding: var(--spacing-lg);
                    border-radius: var(--radius-md);
                    text-align: left;
                }

                .emergency-icon {
                    font-size: 2rem;
                }

                .emergency-item strong {
                    display: block;
                    margin-bottom: var(--spacing-xs);
                }

                .emergency-item p {
                    margin: 0;
                    font-size: var(--font-size-sm);
                }

                .emergency-item a {
                    color: white;
                    text-decoration: underline;
                }

                @media (max-width: 1024px) {
                    .content-card, .content-card.reverse {
                        grid-template-columns: 1fr;
                    }

                    .content-card.reverse .content-text,
                    .content-card.reverse .image-container {
                        order: unset;
                    }
                }

                @media (max-width: 768px) {
                    .hero-title {
                        font-size: 2rem;
                    }

                    .hero-subtitle {
                        font-size: var(--font-size-base);
                    }

                    .emergency-grid, .awareness-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    )
}

export default StudentHomePage
