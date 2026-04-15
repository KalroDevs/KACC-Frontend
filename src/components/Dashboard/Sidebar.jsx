import { FaSeedling, FaChartLine, FaMagic, FaDatabase, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = ({ activeView, setActiveView, onLogout }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <FaChartLine /> },
        { id: 'wizard', label: 'Workflow Wizard', icon: <FaMagic /> },
        { id: 'knowledge', label: 'AI Reference DB', icon: <FaDatabase /> }
    ];

    return (
        <div className="sidebar">
            <div>
                <div className="sidebar-header">
                    <div className="logo-icon">
                        <FaSeedling />
                        <img src='/img/kalro.png' />

                    </div>
                    <h3>KACC</h3>
                    <p>Kenya Agro-Advisory Call Center</p>
                </div>
                <div className="nav-menu">
                    {navItems.map(item => (
                        <div
                            key={item.id}
                            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                            onClick={() => setActiveView(item.id)}
                        >
                            {item.icon} <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="nav-menu" style={{ paddingBottom: '2rem' }}>
                <div className="nav-item" onClick={onLogout}>
                    <FaSignOutAlt /> <span>Logout</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;