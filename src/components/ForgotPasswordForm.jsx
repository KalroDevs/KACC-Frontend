import { useState } from 'react';
import { FaPhone, FaEnvelope, FaPaperPlane, FaShieldAlt } from 'react-icons/fa';
import styles from '../styles/Auth.module.css';

const ForgotPasswordForm = ({ onForgotPassword, onShowToast }) => {
    const [formData, setFormData] = useState({
        staffNumber: '',
        email: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.staffNumber) {
            onShowToast("Please enter staff number", true);
            return;
        }
        onForgotPassword(formData.staffNumber, formData.email);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
                <FaPhone />
                <input 
                    type="tel" 
                    name="staffNumber"
                    placeholder="Staff number" 
                    value={formData.staffNumber}
                    onChange={handleChange}
                    required 
                />
            </div>
            <div className={styles.inputGroup}>
                <FaEnvelope />
                <input 
                    type="email" 
                    name="email"
                    placeholder="Email (optional) for recovery" 
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>
            <button type="submit" className={styles.submitBtn}>
                <FaPaperPlane /> Send Reset Link
            </button>
            <div className={styles.infoNote}>
                <FaShieldAlt /> A secure password reset link will be sent via SMS/email.
            </div>
        </form>
    );
};

export default ForgotPasswordForm;