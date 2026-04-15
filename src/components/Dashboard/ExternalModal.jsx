const ExternalModal = ({ isOpen, onClose, url, title }) => {
    if (!isOpen) return null;

    return (
        <div className="iframe-modal active">
            <div className="modal-content">
                <div className="modal-header">
                    <span>{title}</span>
                    <button className="close-modal" onClick={onClose}>&times;</button>
                </div>
                <iframe className="modal-iframe" src={url} title={title} />
            </div>
        </div>
    );
};

export default ExternalModal;