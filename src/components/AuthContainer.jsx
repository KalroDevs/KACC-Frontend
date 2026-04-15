import { useState } from 'react';
import styles from '../styles/Auth.module.css';
import '../styles/App.css';
import BrandHeader from './BrandHeader';
import LanguageSelector from './LanguageSelector';
import TabBar from './TabBar';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForgotPasswordForm from './ForgotPasswordForm';
import ToastMessage from './ToastMessage';
import AgentDashboard from './AgentDashboard';
import { authService } from '../utils/authService';

// If you have an image, import it:
// import backgroundImage from '../assets/images/kacc.png';

const AuthContainer = () => {
    const [activeTab, setActiveTab] = useState('login');
    const [toast, setToast] = useState({ show: false, message: '', isError: false });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentAgent, setCurrentAgent] = useState(null);

    const showToast = (message, isError = false) => {
        setToast({ show: true, message, isError });
        setTimeout(() => setToast({ ...toast, show: false }), 3000);
    };

    const handleLanguageChange = (lang) => {
        if (lang === 'sw') showToast("Karibu KALRO! Unatumia Kiswahili (demo)", false);
        else showToast("Language set to English. Agent will use preferred language", false);
    };

    const handleLogin = (staffNumber, password, role) => {
        const result = authService.login(staffNumber, password, role);
        showToast(result.message, !result.success);
        
        if (result.success) {
            setCurrentAgent(result.user);
            setIsLoggedIn(true);
        }
    };

    const handleRegister = (userData) => {
        const result = authService.register(userData);
        showToast(result.message, !result.success);
        
        if (result.success) {
            setTimeout(() => {
                setActiveTab('login');
            }, 1500);
        }
    };

    const handleForgotPassword = (staffNumber, email) => {
        const result = authService.forgotPassword(staffNumber, email);
        showToast(result.message, !result.success);
    };

    const handleLogout = () => {
        authService.logout();
        setIsLoggedIn(false);
        setCurrentAgent(null);
        showToast("Logged out successfully", false);
    };

    if (isLoggedIn && currentAgent) {
        return <AgentDashboard agent={currentAgent} onLogout={handleLogout} />;
    }

    // Inline style for background image (optional)
    const backgroundStyle = {
        // backgroundImage: `url(${backgroundImage})`, // Uncomment if you have the image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    return (
        <div className="auth-body" style={backgroundStyle}>
            <div className={styles.authContainer}>
                <BrandHeader />
                <LanguageSelector onLanguageChange={handleLanguageChange} />
                <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
                
                <div className={styles.formsContainer}>
                    {activeTab === 'login' && (
                        <div className={`${styles.authForm} ${styles.activeForm}`}>
                            <LoginForm onLogin={handleLogin} onShowToast={showToast} />
                        </div>
                    )}
                    {activeTab === 'register' && (
                        <div className={`${styles.authForm} ${styles.activeForm}`}>
                            <RegisterForm onRegister={handleRegister} onShowToast={showToast} />
                        </div>
                    )}
                    {activeTab === 'forgot' && (
                        <div className={`${styles.authForm} ${styles.activeForm}`}>
                            <ForgotPasswordForm onForgotPassword={handleForgotPassword} onShowToast={showToast} />
                        </div>
                    )}
                </div>
                
                <footer className={styles.footer}>
                    <i className="fa-solid fa-copyright"></i> Copyrights. All Rights Reserved - Kenya Agricultural and Livestock Research Organization (KALRO)| Supported by NAVCDP
                </footer>
                
                <ToastMessage 
                    show={toast.show} 
                    message={toast.message} 
                    isError={toast.isError} 
                />
            </div>
        </div>
    );
};

export default AuthContainer;