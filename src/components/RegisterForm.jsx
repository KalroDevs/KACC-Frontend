import { useState } from 'react';
import { FaUser, FaPhone, FaIdCard, FaTint, FaMapMarkerAlt, FaSeedling, FaChartLine, FaLock, FaCheckCircle, FaPaperPlane, FaInfoCircle } from 'react-icons/fa';
import RoleSelector from './RoleSelector';
import styles from '../styles/Auth.module.css';

const RegisterForm = ({ onRegister, onShowToast }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        idNumber: '',
        staffNo: '',
        gender: '',
        station: '',
        specialty: '',
        valueChain: '',
        password: '',
        confirmPassword: ''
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
        
        if (!formData.fullName || !formData.phone || !formData.password) {
            onShowToast("Full name, phone and password required", true);
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            onShowToast("Passwords do not match", true);
            return;
        }

        onRegister({
            ...formData,
            role: selectedRole
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.row2col}>
                <div className={styles.inputGroup}>
                    <FaUser />
                    <input type="text" name="fullName" placeholder="Full name" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className={styles.inputGroup}>
                    <FaPhone />
                    <input type="tel" name="phone" placeholder="Phone number" value={formData.phone} onChange={handleChange} required />
                </div>
            </div>
            <div className={styles.row2col}>
                <div className={styles.inputGroup}>
                    <FaIdCard />
                    <input type="text" name="idNumber" placeholder="ID No. (optional)" value={formData.idNumber} onChange={handleChange} />
                </div>
                <div className={styles.inputGroup}>
                    <FaUser />
                    <input type="text" name="staffNo" placeholder="Staff Number e.g. SC001" value={formData.staffNo} onChange={handleChange} />
                </div>
            </div>
            <div className={styles.row2col}>
                <div className={styles.inputGroup}>
                    <FaTint />
                    <select name="gender" value={formData.gender} onChange={handleChange}>
                        <option value="">Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                </div>
                <div className={styles.inputGroup}>
                    <FaMapMarkerAlt />
                    <select name="station" value={formData.station} onChange={handleChange}>
                        <option value="">Station</option>
                        <option>Headquarters</option>
                        <option>Other</option>
                    </select>
                </div>
            </div>
            <div className={styles.row2col}>
                <div className={styles.inputGroup}>
                    <FaSeedling />
                    <select name="specialty" value={formData.specialty} onChange={handleChange}>
                        <option value="">Speciality</option>
                        <option>Crop</option>
                        <option>Livestock</option>
                        <option>NRM</option>
                    </select>
                </div>
                <div className={styles.inputGroup}>
                    <FaChartLine />
                    <input type="text" name="valueChain" placeholder="Value chain (e.g., maize, dairy)" value={formData.valueChain} onChange={handleChange} />
                </div>
            </div>
            <div className={styles.inputGroup}>
                <FaLock />
                <input type="password" name="password" placeholder="Create password" value={formData.password} onChange={handleChange} required />
            </div>
            <div className={styles.inputGroup}>
                <FaCheckCircle />
                <input type="password" name="confirmPassword" placeholder="Confirm password" value={formData.confirmPassword} onChange={handleChange} required />
            </div>
            
            <RoleSelector 
                roles={['agent', 'supervisor']}
                activeRole={selectedRole}
                onRoleChange={setSelectedRole}
                type="register"
            />
            
            <button type="submit" className={styles.submitBtn}>
                <FaPaperPlane /> Register & Request Approval
            </button>
            <div className={styles.infoNote}>
                <FaInfoCircle /> After registration, agents await admin verification.
            </div>
        </form>
    );
};

export default RegisterForm;