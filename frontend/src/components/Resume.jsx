import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { HiOutlineDocumentDownload, HiOutlineEye } from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import './Resume.css';

export default function Resume() {
    const { t } = useTranslation();

    return (
        <SectionWrapper id="resume">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('resume.title')}
                </motion.h2>
                <p>{t('resume.subtitle')}</p>
            </div>

            <motion.div
                className="resume-content"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="resume-icon">
                    <HiOutlineDocumentDownload />
                </div>
                <p>{t('resume.description')}</p>
                <div className="resume-buttons">
                    <a
                        href="/resume.pdf"
                        download
                        className="btn btn-primary"
                        aria-label="Download CV as PDF"
                    >
                        <HiOutlineDocumentDownload /> {t('resume.download')}
                    </a>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        aria-label="View CV online"
                    >
                        <HiOutlineEye /> {t('resume.view')}
                    </a>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
