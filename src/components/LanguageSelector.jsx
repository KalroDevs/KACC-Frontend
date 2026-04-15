import { useState, useEffect } from 'react';
import styles from '../styles/Auth.module.css';

const LanguageSelector = ({ onLanguageChange }) => {
    const [language, setLanguage] = useState('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('kalro_lang_pref');
        if (savedLang) {
            setLanguage(savedLang);
            if (onLanguageChange) onLanguageChange(savedLang);
        }
    }, []);

    const handleLanguageChange = (e) => {
        const lang = e.target.value;
        setLanguage(lang);
        localStorage.setItem('kalro_lang_pref', lang);
        if (onLanguageChange) onLanguageChange(lang);
    };

    return (
        <div className={styles.langRow}>
            <select className={styles.langSelector} value={language} onChange={handleLanguageChange}>
                <option value="en">English</option>
                <option value="sw">Kiswahili</option>
            </select>
        </div>
    );
};

export default LanguageSelector;