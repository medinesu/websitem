import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { HiOutlineArrowDown } from 'react-icons/hi';
import ParticleBackground from './ParticleBackground';
import './Hero.css';

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
    const { t } = useTranslation();

    const scrollToAbout = () => {
        const el = document.getElementById('about');
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    };

    return (
        <section className="hero" id="hero" aria-label="Hero introduction">
            <div className="hero-bg" aria-hidden="true">
                <div className="hero-bg-gradient" />
                <ParticleBackground />
            </div>

            <motion.div
                className="hero-content"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                <motion.span className="hero-greeting mono" variants={item}>
                    {t('hero.greeting')}
                </motion.span>

                <motion.h1 className="hero-name" variants={item}>
                    {t('hero.name')}
                </motion.h1>

                <motion.h2 className="hero-title" variants={item}>
                    {t('hero.title')}
                </motion.h2>

                <motion.p className="hero-tagline" variants={item}>
                    {t('hero.tagline')}
                </motion.p>

                <motion.div className="hero-cta" variants={item}>
                    <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); const el = document.getElementById('contact'); if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' }); }}>
                        {t('hero.cta_contact')}
                    </a>
                </motion.div>
            </motion.div>

            <div className="scroll-indicator" onClick={scrollToAbout} role="button" tabIndex={0} aria-label="Scroll to About section" onKeyDown={(e) => e.key === 'Enter' && scrollToAbout()}>
                <span>{t('hero.scroll')}</span>
                <div className="scroll-indicator-line" />
                <HiOutlineArrowDown size={16} />
            </div>
        </section>
    );
}
