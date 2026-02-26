import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import './About.css';

export default function About() {
    const { t } = useTranslation();

    return (
        <SectionWrapper id="about">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('about.title')}
                </motion.h2>
                <p>{t('about.subtitle')}</p>
            </div>

            <div className="about-grid">
                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p>{t('about.description')}</p>
                    <p>{t('about.description2')}</p>
                    <p>{t('about.description3')}</p>
                </motion.div>

                <motion.div
                    className="about-image-wrapper"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="about-image-frame">
                        <div className="about-avatar">MS</div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
