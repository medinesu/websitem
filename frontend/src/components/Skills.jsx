import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    HiOutlineCode,
    HiOutlineServer,
    HiOutlineDatabase,
    HiOutlineTerminal,
    HiOutlineUserGroup,
} from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import './Skills.css';

const skillData = [
    {
        key: 'frontend',
        icon: HiOutlineCode,
        skills: [
            { name: 'HTML', pct: 100 },
            { name: 'CSS', pct: 80 },
            { name: 'JavaScript', pct: 50 },
        ],
    },
    {
        key: 'backend',
        icon: HiOutlineServer,
        skills: [
            { name: 'Java', pct: 85 },
            { name: 'Python', pct: 65 },
            { name: 'REST API Design', pct: 70 },
        ],
    },
    {
        key: 'database',
        icon: HiOutlineDatabase,
        skills: [
            { name: 'MySQL', pct: 90 },
            { name: 'MSSQL', pct: 97 },
        ],
    },
    {
        key: 'languages',
        icon: HiOutlineTerminal,
        skills: [
            { name: 'Java', pct: 85 },
            { name: 'JavaScript', pct: 50 },
            { name: 'Python', pct: 65 },
            { name: 'C', pct: 98 },
        ],
    },
    {
        key: 'soft',
        icon: HiOutlineUserGroup,
        skills: [
            { name: 'Problem Solving', pct: 95 },
            { name: 'Team Leadership', pct: 95 },
            { name: 'Communication', pct: 90 },
            { name: 'Agile / Scrum', pct: 82 },
        ],
    },
];

export default function Skills() {
    const { t } = useTranslation();

    return (
        <SectionWrapper id="skills">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('skills.title')}
                </motion.h2>
                <p>{t('skills.subtitle')}</p>
            </div>

            <div className="skills-categories">
                {skillData.map((cat, catIdx) => {
                    const Icon = cat.icon;
                    return (
                        <motion.div
                            key={cat.key}
                            className="glass-card skill-category"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIdx * 0.1, duration: 0.5 }}
                        >
                            <h3>
                                <Icon className="cat-icon" />
                                {t(`skills.categories.${cat.key}`)}
                            </h3>
                            <div className="skill-list">
                                {cat.skills.map((skill) => (
                                    <div key={skill.name} className="skill-item">
                                        <div className="skill-info">
                                            <span>{skill.name}</span>
                                            <span className="skill-pct">{skill.pct}%</span>
                                        </div>
                                        <div className="skill-bar-track">
                                            <motion.div
                                                className="skill-bar-fill"
                                                initial={{ scaleX: 0 }}
                                                whileInView={{ scaleX: skill.pct / 100 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
}
