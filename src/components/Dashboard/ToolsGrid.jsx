import { FaTractor, FaLeaf, FaChartLine, FaGlobeAfrica, FaChalkboardTeacher, FaBookOpen } from 'react-icons/fa';

const ToolsGrid = ({ openTool }) => {
    const tools = [
        { id: 'selector', name: 'Crop/Livestock Selector', description: 'Variety recommendation & best-fit crops', icon: <FaTractor />, url: 'https://selector.kalro.org' },
        { id: 'planthealth', name: 'Crop Health Platform', description: 'Pest/disease diagnosis & early warning', icon: <FaLeaf />, url: 'https://planthealth.kalro.org' },
        { id: 'kaop', name: 'KAOP AgriPortal', description: 'Market prices & weather advisories', icon: <FaChartLine />, url: 'https://www.kaop.co.ke' },
        { id: 'soil', name: 'Soil Health Dashboard', description: 'Soil fertility maps & recommendations', icon: <FaGlobeAfrica />, url: 'https://www.kalro.org/soilhealth' },
        { id: 'extension', name: 'KALRO e-Extension', description: 'Digital extension guides & training', icon: <FaChalkboardTeacher />, url: 'https://www.kalro.org/eextension' },
        { id: 'navcdp', name: 'NAVCDP Knowledge Hub', description: 'Value chain protocols & climate-smart ag', icon: <FaBookOpen />, url: 'https://navcdp.go.ke/knowledge' }
    ];

    return (
        <div className="tools-section">
            <div className="section-title">
                <FaChartLine /> KALRO Digital Tools & Platforms
            </div>
            <div className="tools-grid">
                {tools.map(tool => (
                    <div key={tool.id} className="tool-card" onClick={() => openTool(tool.url, tool.name)}>
                        <div className="tool-icon">{tool.icon}</div>
                        <div className="tool-info">
                            <h4>{tool.name}</h4>
                            <p>{tool.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ToolsGrid;