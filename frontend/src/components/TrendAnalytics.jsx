import React, { useState, useEffect } from 'react';
import { Line, Pie, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import './TrendAnalytics.css';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const TrendAnalytics = () => {
    const [stats, setStats] = useState(null);
    const [timeSeries, setTimeSeries] = useState([]);
    const [languageData, setLanguageData] = useState({});
    const [categoryData, setCategoryData] = useState({});
    const [culturalPatterns, setCulturalPatterns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState('day');

    useEffect(() => {
        fetchAnalytics();
    }, [period]);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            const response = await fetch(`/api/analytics?period=${period}`);
            const data = await response.json();

            if (data.success) {
                setStats(data.dashboardStats);
                setTimeSeries(data.timeSeries);
                setLanguageData(data.languageDistribution);
                setCategoryData(data.categoryBreakdown);
                setCulturalPatterns(data.culturalPatterns);
            }
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    // Time series chart data
    const timeSeriesChartData = {
        labels: timeSeries.map(t => t.date),
        datasets: [
            {
                label: 'Total Incidents',
                data: timeSeries.map(t => t.count),
                borderColor: 'rgb(102, 126, 234)',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Critical Incidents',
                data: timeSeries.map(t => t.critical),
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    // Language distribution pie chart
    const languagePieData = {
        labels: Object.values(languageData).map(l => l.name),
        datasets: [{
            data: Object.values(languageData).map(l => l.flaggedCount),
            backgroundColor: [
                'rgba(102, 126, 234, 0.8)',
                'rgba(118, 75, 162, 0.8)',
                'rgba(237, 100, 166, 0.8)',
                'rgba(255, 154, 158, 0.8)',
                'rgba(250, 208, 196, 0.8)',
                'rgba(189, 224, 254, 0.8)'
            ],
            borderWidth: 2,
            borderColor: '#fff'
        }]
    };

    // Category bar chart
    const categoryBarData = {
        labels: Object.keys(categoryData).map(k => k.charAt(0).toUpperCase() + k.slice(1)),
        datasets: [{
            label: 'Incident Count',
            data: Object.values(categoryData).map(c => c.count),
            backgroundColor: 'rgba(102, 126, 234, 0.8)',
            borderColor: 'rgb(102, 126, 234)',
            borderWidth: 1
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top'
            }
        }
    };

    if (loading) {
        return (
            <div className="analytics-container">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="analytics-container">
            <div className="analytics-header">
                <h1>📊 Harassment Trend Analytics</h1>
                <div className="period-selector">
                    <button
                        className={period === 'day' ? 'active' : ''}
                        onClick={() => setPeriod('day')}
                    >
                        Daily
                    </button>
                    <button
                        className={period === 'week' ? 'active' : ''}
                        onClick={() => setPeriod('week')}
                    >
                        Weekly
                    </button>
                    <button
                        className={period === 'month' ? 'active' : ''}
                        onClick={() => setPeriod('month')}
                    >
                        Monthly
                    </button>
                </div>
            </div>

            {/* Dashboard Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📨</div>
                    <div className="stat-content">
                        <h3>{stats?.totalMessages || 0}</h3>
                        <p>Total Messages</p>
                    </div>
                </div>
                <div className="stat-card flagged">
                    <div className="stat-icon">⚠️</div>
                    <div className="stat-content">
                        <h3>{stats?.flaggedMessages || 0}</h3>
                        <p>Flagged Messages</p>
                        <span className="stat-badge">{stats?.flagRate || 0}% flag rate</span>
                    </div>
                </div>
                <div className="stat-card critical">
                    <div className="stat-icon">🚨</div>
                    <div className="stat-content">
                        <h3>{stats?.criticalIncidents || 0}</h3>
                        <p>Critical Incidents</p>
                    </div>
                </div>
                <div className="stat-card pending">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-content">
                        <h3>{stats?.pendingReports || 0}</h3>
                        <p>Pending Reports</p>
                    </div>
                </div>
            </div>

            {/* Time Series Chart */}
            <div className="chart-section">
                <h2>Incident Trends Over Time</h2>
                <div className="chart-container">
                    <Line data={timeSeriesChartData} options={chartOptions} />
                </div>
            </div>

            {/* Language and Category Charts */}
            <div className="charts-row">
                <div className="chart-section half">
                    <h2>Language Distribution</h2>
                    <div className="chart-container">
                        <Pie data={languagePieData} options={chartOptions} />
                    </div>
                    <div className="language-stats">
                        {Object.values(languageData).map(lang => (
                            <div key={lang.code} className="language-item">
                                <span className="lang-name">{lang.name}</span>
                                <span className="lang-count">{lang.flaggedCount} incidents</span>
                                <span className="lang-severity">Avg: {lang.averageSeverity}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="chart-section half">
                    <h2>Category Breakdown</h2>
                    <div className="chart-container">
                        <Bar data={categoryBarData} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* Cultural Patterns */}
            {culturalPatterns.length > 0 && (
                <div className="chart-section">
                    <h2>🌏 Cultural Patterns Detected</h2>
                    <div className="cultural-patterns-grid">
                        {culturalPatterns.map((pattern, index) => (
                            <div key={index} className="pattern-card">
                                <div className="pattern-header">
                                    <h3>{pattern.type.replace(/([A-Z])/g, ' $1').trim()}</h3>
                                    <span className="pattern-count">{pattern.count}</span>
                                </div>
                                <p className="pattern-description">{pattern.description}</p>
                                <div className="pattern-severity">
                                    Severity: <span className="severity-badge">{pattern.severity}/10</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Export Button */}
            <div className="export-section">
                <button className="btn-export" onClick={() => window.open('/api/analytics/export', '_blank')}>
                    📥 Export Full Report (PDF)
                </button>
            </div>
        </div>
    );
};

export default TrendAnalytics;
