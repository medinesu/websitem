import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import './Experience.css';

export default function Experience() {
    const { t } = useTranslation();
    const items = t('experience.items', { returnObjects: true });

    return (
        <SectionWrapper id="experience">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('experience.title')}
                </motion.h2>
                <p>{t('experience.subtitle')}</p>
            </div>

            <div className="timeline">
                {items.map((exp, i) => (
                    <motion.div
                        key={i}
                        className="timeline-item"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                    >
                        <div className="timeline-dot" />
                        <div className="glass-card timeline-card">
                            <h3>{exp.role}</h3>
                            <span className="timeline-company">{exp.company}</span>
                            <div className="timeline-period">{exp.period}</div>
                            <p>{exp.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
