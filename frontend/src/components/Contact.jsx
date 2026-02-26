import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import { sendContactForm } from '../utils/api';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
    const { t } = useTranslation();
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = true;
        if (!form.subject.trim()) e.subject = true;
        if (!form.message.trim()) e.message = true;
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        setStatus(null);
        try {
            await sendContactForm(form);
            setStatus('success');
            setForm(initialForm);
        } catch {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: false }));
    };

    const infoCards = [
        { icon: HiOutlineMail, label: t('contact.info.email'), value: 'efemedinesultan@gmail.com' },
        { icon: HiOutlineLocationMarker, label: t('contact.info.location'), value: 'Hatay, Turkey' },
        { icon: HiOutlinePhone, label: t('contact.info.phone'), value: '+90 549 102 03 03' },
    ];

    return (
        <SectionWrapper id="contact">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('contact.title')}
                </motion.h2>
                <p>{t('contact.subtitle')}</p>
            </div>

            <div className="contact-grid">
                <motion.form
                    className="glass-card contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    noValidate
                >
                    <div className="form-group">
                        <label htmlFor="contact-name">{t('contact.form.name')}</label>
                        <input
                            id="contact-name"
                            type="text"
                            className={`form-input${errors.name ? ' error' : ''}`}
                            value={form.name}
                            onChange={handleChange('name')}
                            placeholder={t('contact.form.name')}
                            required
                            autoComplete="name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-email">{t('contact.form.email')}</label>
                        <input
                            id="contact-email"
                            type="email"
                            className={`form-input${errors.email ? ' error' : ''}`}
                            value={form.email}
                            onChange={handleChange('email')}
                            placeholder={t('contact.form.email')}
                            required
                            autoComplete="email"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-subject">{t('contact.form.subject')}</label>
                        <input
                            id="contact-subject"
                            type="text"
                            className={`form-input${errors.subject ? ' error' : ''}`}
                            value={form.subject}
                            onChange={handleChange('subject')}
                            placeholder={t('contact.form.subject')}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">{t('contact.form.message')}</label>
                        <textarea
                            id="contact-message"
                            className={`form-input${errors.message ? ' error' : ''}`}
                            value={form.message}
                            onChange={handleChange('message')}
                            placeholder={t('contact.form.message')}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                        {loading ? t('contact.form.sending') : t('contact.form.send')}
                    </button>
                    {status && (
                        <div className={`status-message ${status}`}>
                            {t(`contact.form.${status}`)}
                        </div>
                    )}
                </motion.form>

                <motion.div
                    className="contact-info-cards"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {infoCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div key={i} className="glass-card contact-info-card">
                                <div className="contact-info-icon"><Icon /></div>
                                <div className="contact-info-text">
                                    <h4>{card.label}</h4>
                                    <p>{card.value}</p>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
