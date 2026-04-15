import { FaHeadset, FaUserShield, FaChalkboardTeacher, FaTractor } from 'react-icons/fa';
import styles from '../styles/Auth.module.css';

const RoleSelector = ({ roles, activeRole, onRoleChange, type = 'login' }) => {
    const getIcon = (role) => {
        switch(role) {
            case 'agent': return <FaHeadset />;
            case 'admin': return <FaUserShield />;
            case 'supervisor': return <FaChalkboardTeacher />;
            case 'farmer': return <FaTractor />;
            default: return <FaHeadset />;
        }
    };

    const getLabel = (role) => {
        switch(role) {
            case 'agent': return 'Agent';
            case 'admin': return 'Admin';
            case 'supervisor': return 'Supervisor';
            case 'farmer': return 'Supervisor (self)';
            default: return role;
        }
    };

    return (
        <div className={styles.roleButtons}>
            <span className={styles.roleLabelSm}>
                <FaUserShield /> {type === 'login' ? 'Login as:' : 'Register as (Role):'}
            </span>
            <div className={styles.roleFlex}>
                {roles.map(role => (
                    <label 
                        key={role} 
                        className={`${styles.rolePill} ${activeRole === role ? styles.activePill : ''}`}
                        onClick={() => onRoleChange(role)}
                    >
                        {getIcon(role)} {getLabel(role)}
                        <input type="radio" name={`${type}Role`} value={role} hidden checked={activeRole === role} readOnly />
                    </label>
                ))}
            </div>
            {type === 'register' && (
                <small style={{ fontSize: '0.7rem', display: 'block', marginTop: '5px' }}>
                    Agents require admin approval.
                </small>
            )}
        </div>
    );
};

export default RoleSelector;