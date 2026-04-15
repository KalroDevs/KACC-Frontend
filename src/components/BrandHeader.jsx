import { FaHeadset } from 'react-icons/fa';
import { MdMic } from 'react-icons/md';
import styles from '../styles/Auth.module.css';

const BrandHeader = () => {
    return (
        <div className={styles.brandHeader}>
            <div className={styles.logoIcon}>
                <FaHeadset />
            </div>
            <h1>KALRO Agro-Advisory Call Center</h1>
            <p>Agent & AI powered support</p>
            <div className={styles.badge}>
                <MdMic /> Agent & AI powered support
            </div>
        </div>
    );
};

export default BrandHeader;