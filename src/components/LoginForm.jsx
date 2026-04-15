import { useState } from 'react';
import { FaHeadset, FaLock, FaMicrophoneAlt, FaRobot } from 'react-icons/fa';
import RoleSelector from './RoleSelector';
import styles from '../styles/Auth.module.css';

const LoginForm = ({ onLogin, onShowToast }) => {
    const [formData, setFormData] = useState({
        staffNumber: '',
        password: ''
    });
    const [selectedRole, setSelectedRole] = useState('agent');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.staffNumber || !formData.password) {
            onShowToast("Please enter staff number & password", true);
            return;
        }
        onLogin(formData.staffNumber, formData.password, selectedRole);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
                <FaHeadset />
                <input 
                    type="text" 
                    name="staffNumber"
                    placeholder="Staff number (e.g., SC001)" 
                    value={formData.staffNumber}
                    onChange={handleChange}
                    required 
                />
            </div>
            <div className={styles.inputGroup}>
                <FaLock />
                <input 
                    type="password" 
                    name="password"
                    placeholder="Password" 
                    value={formData.password}
                    onChange={handleChange}
                    required 
                />
            </div>
            <RoleSelector 
                roles={['agent', 'admin', 'supervisor']}
                activeRole={selectedRole}
                onRoleChange={setSelectedRole}
                type="login"
            />
            <button type="submit" className={styles.submitBtn}>
                <FaMicrophoneAlt /> Sign in & Start Session
            </button>
            <div className={styles.infoNote}>
                <FaRobot /> Powered by AI reference database and agricultural and livestock domain expert services
            </div>
        </form>
    );
};

export default LoginForm;