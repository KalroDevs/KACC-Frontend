import { useEffect, useRef, useState } from 'react';
import ToolsGrid from './ToolsGrid';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

const DashboardView = ({ openTool }) => {
    const chartRef = useRef(null);
    let chartInstance = useRef(null);
    const [stats, setStats] = useState({
        totalCalls: 36,
        aiResolved: 31,
        avgHandleTime: 3.9,
        satisfaction: 95
    });

    useEffect(() => {
        // Animate stats counting
        const animateValue = (start, end, duration, setter) => {
            const increment = (end - start) / (duration / 16);
            let current = start;
            const timer = setInterval(() => {
                current += increment;
                if (current >= end) {
                    clearInterval(timer);
                    setter(end);
                } else {
                    setter(Math.round(current));
                }
            }, 16);
        };

        animateValue(0, 36, 1000, (val) => setStats(prev => ({ ...prev, totalCalls: val })));
        animateValue(0, 31, 1000, (val) => setStats(prev => ({ ...prev, aiResolved: val })));

        // Load Chart.js dynamically
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
        script.onload = () => {
            if (chartRef.current && window.Chart) {
                const ctx = chartRef.current.getContext('2d');
                if (chartInstance.current) {
                    chartInstance.current.destroy();
                }
                chartInstance.current = new window.Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                        datasets: [{
                            label: 'Calls Handled',
                            data: [28, 32, 36, 34, 39, 36],
                            borderColor: '#1b5e20',
                            backgroundColor: 'rgba(27, 94, 32, 0.1)',
                            borderWidth: 3,
                            tension: 0.4,
                            fill: true,
                            pointBackgroundColor: '#ffb74d',
                            pointBorderColor: '#fff',
                            pointBorderWidth: 2,
                            pointRadius: 5,
                            pointHoverRadius: 7
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                position: 'top',
                                labels: {
                                    font: {
                                        family: 'Inter',
                                        size: 12
                                    }
                                }
                            },
                            tooltip: {
                                backgroundColor: 'rgba(0,0,0,0.8)',
                                padding: 10,
                                cornerRadius: 8
                            }
                        },
                        interaction: {
                            intersect: false,
                            mode: 'index'
                        }
                    }
                });
            }
        };
        document.body.appendChild(script);

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
            document.body.removeChild(script);
        };
    }, []);

    const recentCalls = [
        { caller: '+254712345678', query: 'Maize fall armyworm', resolution: 'RAG biopesticide', status: 'Closed', time: '10:30 AM' },
        { caller: '+254722334455', query: 'Dairy mastitis', resolution: 'Veterinary referral', status: 'Follow-up', time: '11:15 AM' },
        { caller: '+254733221188', query: 'Drought management', resolution: 'Climate-smart practices', status: 'Closed', time: '1:45 PM' },
        { caller: '+254711445566', query: 'Soil fertility', resolution: 'Fertilizer recommendation', status: 'In Progress', time: '2:30 PM' }
    ];

    const getStatusColor = (status) => {
        switch(status) {
            case 'Closed': return '#4caf50';
            case 'Follow-up': return '#ff9800';
            case 'In Progress': return '#2196f3';
            default: return '#9e9e9e';
        }
    };

    return (
        <div id="dashboardView">
            <ToolsGrid openTool={openTool} />
            
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-title">Today's Calls</div>
                    <div className="stat-number">{stats.totalCalls}</div>
                    <div className="stat-trend up">
                        <FaArrowUp /> +12% from yesterday
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-title">AI-Assisted Resolution</div>
                    <div className="stat-number">{stats.aiResolved}</div>
                    <div className="stat-trend up">
                        <FaArrowUp /> +8% efficiency
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-title">Avg Handle Time</div>
                    <div className="stat-number">{stats.avgHandleTime}min</div>
                    <div className="stat-trend down">
                        <FaArrowDown /> -0.5min improvement
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-title">Customer Satisfaction</div>
                    <div className="stat-number">{stats.satisfaction}%</div>
                    <div className="stat-trend up">
                        <FaArrowUp /> Excellent rating
                    </div>
                </div>
            </div>
            
            <div className="stage-form-card">
                <h4>Call Volume Trends</h4>
                <canvas ref={chartRef} height="100"></canvas>
            </div>
            
            <div className="stage-form-card">
                <h4>Recent Call Logs</h4>
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Caller ID</th>
                                <th>Query</th>
                                <th>Resolution</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentCalls.map((call, index) => (
                                <tr key={index} style={{ transition: 'background 0.2s' }}>
                                    <td>{call.time}</td>
                                    <td>{call.caller}</td>
                                    <td>{call.query}</td>
                                    <td>{call.resolution}</td>
                                    <td>
                                        <span style={{
                                            background: `${getStatusColor(call.status)}20`,
                                            color: getStatusColor(call.status),
                                            padding: '4px 8px',
                                            borderRadius: '12px',
                                            fontSize: '0.7rem',
                                            fontWeight: '600'
                                        }}>
                                            {call.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;