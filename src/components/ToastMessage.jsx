import styles from '../styles/Auth.module.css';

const ToastMessage = ({ message, isError, show }) => {
    return (
        <div 
            className={styles.toastMsg}
            style={{
                opacity: show ? 1 : 0,
                backgroundColor: isError ? '#b71c1ce6' : '#1b5e20e6'
            }}
        >
            {message}
        </div>
    );
};

export default ToastMessage;