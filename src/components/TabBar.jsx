import { FaSignInAlt, FaUserPlus, FaKey } from 'react-icons/fa';
import styles from '../styles/Auth.module.css';

const TabBar = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'login', label: 'Login', icon: <FaSignInAlt /> },
        { id: 'register', label: 'Register', icon: <FaUserPlus /> },
        { id: 'forgot', label: 'Forgot Password', icon: <FaKey /> }
    ];

    return (
        <div className={styles.tabBar}>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={`${styles.tabBtn} ${activeTab === tab.id ? styles.active : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.icon} {tab.label}
                </button>
            ))}
        </div>
    );
};

export default TabBar;