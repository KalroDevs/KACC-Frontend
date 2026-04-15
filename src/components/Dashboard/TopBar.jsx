import { FaCircle, FaLanguage, FaMicrophoneAlt } from 'react-icons/fa';

const TopBar = ({ agent }) => {
    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    return (
        <div className="top-bar">
            <div className="agent-info">
                <div className="agent-avatar">
                    {getInitials(agent.name)}
                </div>
                <div>
                    <strong>{agent.name}</strong>
                    <br />
                    <span className="status-badge">
                        <FaCircle style={{ fontSize: '0.5rem', color: '#2ecc71' }} /> Online
                    </span>
                </div>
            </div>
            <div>
                <FaLanguage /> English | <FaMicrophoneAlt /> RAG Ready
            </div>
        </div>
    );
};

export default TopBar;