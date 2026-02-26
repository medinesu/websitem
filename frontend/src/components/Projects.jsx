import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { HiOutlineFolder, HiOutlineExternalLink, HiOutlineCode } from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import './Projects.css';

export default function Projects() {
    const { t } = useTranslation();
    const items = t('projects.items', { returnObjects: true });

    return (
        <SectionWrapper id="projects">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('projects.title')}
                </motion.h2>
                <p>{t('projects.subtitle')}</p>
            </div>

            <div className="projects-grid">
                {items.map((proj, i) => (
                    <motion.div
                        key={i}
                        className="glass-card project-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.12, duration: 0.5 }}
                        whileHover={{ y: -6 }}
                    >
                        <HiOutlineFolder className="project-icon" />
                        <h3>{proj.title}</h3>
                        <p>{proj.description}</p>
                        <div className="project-tags">
                            {proj.tags.map((tag) => (
                                <span key={tag} className="tag">{tag}</span>
                            ))}
                        </div>
                        <div className="project-links">
                            <a href="#" aria-label={`${t('projects.viewCode')} - ${proj.title}`}>
                                <HiOutlineCode /> {t('projects.viewCode')}
                            </a>
                            <a href="#" aria-label={`${t('projects.viewLive')} - ${proj.title}`}>
                                <HiOutlineExternalLink /> {t('projects.viewLive')}
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
