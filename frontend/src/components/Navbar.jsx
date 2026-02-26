import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineGlobeAlt } from 'react-icons/hi';
import './Navbar.css';

const navItems = [
    { key: 'home', href: '#hero' },
    { key: 'about', href: '#about' },
    { key: 'skills', href: '#skills' },
    { key: 'contact', href: '#contact' },
];

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const toggleLang = () => {
        i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en');
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const el = document.querySelector(href);
        if (el) {
            const top = el.offsetTop - 70;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <>
            <motion.nav
                className={`navbar${scrolled ? ' scrolled' : ''}`}
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="container">
                    <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
                        M<span>.</span>S
                    </a>

                    <div className={`nav-links${menuOpen ? ' open' : ''}`}>
                        {navItems.map((item, i) => (
                            <motion.a
                                key={item.key}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i, duration: 0.3 }}
                            >
                                {t(`nav.${item.key}`)}
                            </motion.a>
                        ))}
                    </div>

                    <div className="nav-actions">
                        <button
                            className="lang-toggle"
                            onClick={toggleLang}
                            aria-label="Toggle language"
                            title={i18n.language === 'en' ? 'Türkçe\'ye geç' : 'Switch to English'}
                        >
                            <HiOutlineGlobeAlt size={16} />
                            {i18n.language.toUpperCase()}
                        </button>

                        <button
                            className={`hamburger${menuOpen ? ' active' : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={menuOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="mobile-overlay active"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMenuOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
