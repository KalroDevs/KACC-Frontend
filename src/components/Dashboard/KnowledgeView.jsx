import { FaDatabase } from 'react-icons/fa';

const KnowledgeView = () => {
    return (
        <div id="knowledgeView">
            <div className="stage-form-card">
                <h3><FaDatabase /> AI Reference Database Governance</h3>
                <p>2,945 chunks | 168 docs | Embeddings: text-embedding-3-small</p>
                <div className="rag-suggestion">
                    ✓ Content validation: SME + agent feedback loop active.
                </div>
            </div>
        </div>
    );
};

export default KnowledgeView;