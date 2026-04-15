const LoadingSkeleton = () => {
    return (
        <div style={{ padding: '1.5rem' }}>
            <div className="skeleton" style={{ height: '100px', borderRadius: '16px', marginBottom: '1rem' }}></div>
            <div className="skeleton" style={{ height: '200px', borderRadius: '16px', marginBottom: '1rem' }}></div>
            <div className="skeleton" style={{ height: '150px', borderRadius: '16px' }}></div>
        </div>
    );
};

export default LoadingSkeleton;