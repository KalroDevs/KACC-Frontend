import { useState, useEffect } from 'react';
import ScientistTable from './ScientistTable';

const WorkflowWizard = () => {
    const [currentStage, setCurrentStage] = useState(1);
    const [completedStages, setCompletedStages] = useState([]);
    const [stageData, setStageData] = useState({});
    const [feedback, setFeedback] = useState('');

    const workflowStages = {
        1: { title: "1. Call Initiation", fields: ["callerPhone", "callerName", "location"] },
        2: { title: "2. Language Selection", fields: ["preferredLanguage"] },
        3: { title: "3. Purpose Identification", fields: ["queryCategory", "subCategory"] },
        4: { title: "4. Context Enrichment", fields: ["cropType", "symptoms", "severity"] },
        5: { title: "5. Query Retrieval", fields: ["retrievalMethod", "topResult"] },
        6: { title: "6. Response Delivery", fields: ["diagnosis", "recommendation"] },
        7: { title: "7. Validation", fields: ["callerUnderstanding"] },
        8: { title: "8. Escalation (Scientist)", fields: ["escalationNeeded", "escalationReason", "assignedScientist"] },
        9: { title: "9. Follow-up", fields: ["followUpDate", "followUpMethod"] },
        10: { title: "10. Call Closure", fields: ["summaryAdvice", "referenceId"] },
        11: { title: "11. Post-Call Structuring", fields: ["structuredLabels", "finalOutcome"] }
    };

    useEffect(() => {
        // Load saved data from localStorage
        const savedCompleted = localStorage.getItem('completedStages');
        const savedData = localStorage.getItem('stageFormData');
        if (savedCompleted) setCompletedStages(JSON.parse(savedCompleted));
        if (savedData) setStageData(JSON.parse(savedData));
    }, []);

    const saveCurrentStageData = () => {
        const form = document.getElementById('stageFormContainer');
        if (!form) return;

        const inputs = form.querySelectorAll('input, select, textarea');
        const data = {};
        inputs.forEach(input => {
            if (input.id) data[input.id] = input.value;
        });

        const newStageData = { ...stageData, [currentStage]: data };
        setStageData(newStageData);
        localStorage.setItem('stageFormData', JSON.stringify(newStageData));

        if (!completedStages.includes(currentStage)) {
            const newCompleted = [...completedStages, currentStage];
            setCompletedStages(newCompleted);
            localStorage.setItem('completedStages', JSON.stringify(newCompleted));
            setFeedback(`Stage ${currentStage} saved! ${currentStage === 8 ? 'Scientist assigned for escalation.' : ''}`);
            
            if (currentStage === 11) {
                alert("✅ Call fully processed & logged for RAG database.");
            }
        } else {
            setFeedback(`Stage data updated.`);
        }
    };

    const goToStage = (stage) => {
        if (stage > currentStage && !completedStages.includes(stage - 1)) {
            alert("Complete previous stages first.");
            return;
        }
        setCurrentStage(stage);
        setFeedback('');
    };

    const renderForm = () => {
        const stage = currentStage;
        
        if (stage === 8) {
            return (
                <div id="stageFormContainer">
                    <div className="form-grid">
                        <div className="input-field">
                            <label>Escalation Needed?</label>
                            <select id="escalationNeeded" defaultValue={stageData[stage]?.escalationNeeded || 'No'}>
                                <option>No</option>
                                <option>Yes - SME/Scientist</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Escalation Reason</label>
                            <textarea id="escalationReason" rows="2" placeholder="e.g., Complex disease outbreak, need expert diagnosis" defaultValue={stageData[stage]?.escalationReason || ''} />
                        </div>
                    </div>
                    <ScientistTable onSelectScientist={(scientist) => {
                        const scientistInput = document.getElementById('assignedScientist');
                        if (scientistInput) {
                            scientistInput.value = `${scientist.name} | ${scientist.phone} | ${scientist.station}`;
                        }
                        setFeedback(`Scientist assigned: ${scientist.name} (${scientist.station}).`);
                    }} />
                    <div className="input-field" style={{ marginTop: '1rem' }}>
                        <label>Selected Scientist (click on row)</label>
                        <input type="text" id="assignedScientist" readOnly placeholder="Click on any scientist above to assign" style={{ background: '#f0f7ed' }} defaultValue={stageData[stage]?.assignedScientist || ''} />
                    </div>
                </div>
            );
        }

        // Generic form for other stages
        return (
            <div id="stageFormContainer">
                <div className="form-grid">
                    {workflowStages[stage].fields.map(field => {
                        const defaultValue = stageData[stage]?.[field] || '';
                        switch (field) {
                            case 'callerPhone':
                                return <div key={field} className="input-field"><label>Caller Phone</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'callerName':
                                return <div key={field} className="input-field"><label>Caller Name</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'location':
                                return <div key={field} className="input-field"><label>Location</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'preferredLanguage':
                                return <div key={field} className="input-field"><label>Language</label><select id={field} defaultValue={defaultValue}><option>English</option><option>Kiswahili</option></select></div>;
                            case 'queryCategory':
                                return <div key={field} className="input-field"><label>Query Category</label><select id={field} defaultValue={defaultValue}><option>Crop production</option><option>Livestock production</option><option>Pest & disease</option><option>Weather & climate advisory</option><option>Market/pricing info</option><option>Inputs (seeds, feeds, fertilizer)</option><option>Mechanization</option><option>Training/events</option><option>Complaints/feedback</option><option>Natural Resource Management</option></select></div>;
                            case 'subCategory':
                                return <div key={field} className="input-field"><label>Submit Question</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'cropType':
                                return <div key={field} className="input-field"><label>Crop Type</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'symptoms':
                                return <div key={field} className="input-field"><label>Symptoms</label><textarea id={field} rows="2" defaultValue={defaultValue} /></div>;
                            case 'severity':
                                return <div key={field} className="input-field"><label>Severity</label><select id={field} defaultValue={defaultValue}><option>Low</option><option>Medium</option><option>High</option></select></div>;
                            case 'retrievalMethod':
                                return <div key={field} className="input-field"><label>Retrieval Method</label><select id={field} defaultValue={defaultValue}><option>RAG Vector DB</option><option>Knowledge Base</option></select></div>;
                            case 'topResult':
                                return <div key={field} className="input-field"><label>Top Result</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'diagnosis':
                                return <div key={field} className="input-field"><label>Diagnosis</label><textarea id={field} rows="2" defaultValue={defaultValue} /></div>;
                            case 'recommendation':
                                return <div key={field} className="input-field"><label>Recommendation</label><textarea id={field} rows="2" defaultValue={defaultValue} /></div>;
                            case 'callerUnderstanding':
                                return <div key={field} className="input-field"><label>Caller Understanding?</label><select id={field} defaultValue={defaultValue}><option>Yes</option><option>No</option></select></div>;
                            case 'followUpDate':
                                return <div key={field} className="input-field"><label>Follow-up Date</label><input type="date" id={field} defaultValue={defaultValue} /></div>;
                            case 'followUpMethod':
                                return <div key={field} className="input-field"><label>Method</label><select id={field} defaultValue={defaultValue}><option>SMS</option><option>Call</option></select></div>;
                            case 'summaryAdvice':
                                return <div key={field} className="input-field"><label>Summary Advice</label><textarea id={field} rows="2" defaultValue={defaultValue} /></div>;
                            case 'referenceId':
                                return <div key={field} className="input-field"><label>Reference ID</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'structuredLabels':
                                return <div key={field} className="input-field"><label>Structured Labels</label><input id={field} defaultValue={defaultValue} /></div>;
                            case 'finalOutcome':
                                return <div key={field} className="input-field"><label>Final Outcome</label><textarea id={field} rows="2" defaultValue={defaultValue} /></div>;
                            default:
                                return null;
                        }
                    })}
                </div>
            </div>
        );
    };

    const renderWizardSteps = () => {
        const steps = [];
        for (let i = 1; i <= 11; i++) {
            steps.push(
                <div
                    key={i}
                    className={`step-item ${currentStage === i ? 'active' : ''} ${completedStages.includes(i) ? 'completed' : ''}`}
                    onClick={() => goToStage(i)}
                >
                    <div className="step-circle">{i}</div>
                    <div className="step-label">Step {i}</div>
                </div>
            );
        }
        return steps;
    };

    return (
        <>
            <div className="wizard-container">
                <div className="wizard-steps">
                    {renderWizardSteps()}
                </div>
                <div className="wizard-actions">
                    <button className="wizard-btn" disabled={currentStage === 1} onClick={() => goToStage(currentStage - 1)}>
                        Previous
                    </button>
                    <button className="wizard-btn" disabled={currentStage === 11} onClick={() => goToStage(currentStage + 1)}>
                        Next
                    </button>
                </div>
            </div>
            
            <div className="stage-form-card">
                <h4>{workflowStages[currentStage]?.title}</h4>
                {renderForm()}
                <div className="rag-suggestion" id="stageFeedback">
                    {feedback || (completedStages.includes(currentStage) ? 
                        <span><i className="fas fa-check-circle"></i> Stage completed. You can edit and save again.</span> : 
                        <span><i className="fas fa-info-circle"></i> Fill details & save.</span>
                    )}
                </div>
                <button className="btn-primary" onClick={saveCurrentStageData}>
                    Save & Mark Complete
                </button>
            </div>
        </>
    );
};

export default WorkflowWizard;