import { useState } from 'react';

const ToolCard = ({ tool, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="tool-card"
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
        >
            <div className="tool-icon" style={{
                transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)',
                transition: 'all 0.3s ease'
            }}>
                {tool.icon}
            </div>
            <div className="tool-info">
                <h4>{tool.name}</h4>
                <p>{tool.description}</p>
            </div>
        </div>
    );
};

export default ToolCard;