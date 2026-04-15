import { useState, useEffect } from 'react';
import Sidebar from './Dashboard/Sidebar';
import TopBar from './Dashboard/TopBar';
import DashboardView from './Dashboard/DashboardView';
import WorkflowWizard from './Dashboard/WorkflowWizard';
import KnowledgeView from './Dashboard/KnowledgeView';
import ExternalModal from './Dashboard/ExternalModal';
import LoadingSkeleton from './Dashboard/LoadingSkeleton';
import '../styles/Dashboard.css';

const AgentDashboard = ({ agent, onLogout }) => {
    const [activeView, setActiveView] = useState('dashboard');
    const [modalOpen, setModalOpen] = useState(false);
    const [modalUrl, setModalUrl] = useState('');
    const [modalTitle, setModalTitle] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading data
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    const openTool = (url, title) => {
        setModalUrl(url);
        setModalTitle(title);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalUrl('');
    };

    const renderView = () => {
        if (loading) {
            return <LoadingSkeleton />;
        }
        
        switch(activeView) {
            case 'dashboard':
                return <DashboardView openTool={openTool} />;
            case 'wizard':
                return <WorkflowWizard />;
            case 'knowledge':
                return <KnowledgeView />;
            default:
                return <DashboardView openTool={openTool} />;
        }
    };

    return (
        <div className="dashboard">
            <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={onLogout} />
            <div className="main-content">
                <TopBar agent={agent} />
                {renderView()}
            </div>
            
            <ExternalModal 
                isOpen={modalOpen} 
                onClose={closeModal} 
                url={modalUrl} 
                title={modalTitle} 
            />
        </div>
    );
};

export default AgentDashboard;