import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { submitFeedback } from '../utils/api';
import './AdminFeedback.css';

const initialForm = { name: '', email: '', type: 'general', message: '' };

export default function AdminFeedback() {
    const { t } = useTranslation();
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = true;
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
            await submitFeedback(form);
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

    return (
        <SectionWrapper id="feedback">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {t('feedback.title')}
                </motion.h2>
                <p>{t('feedback.subtitle')}</p>
            </div>

            <div className="feedback-form-wrapper">
                <motion.form
                    className="glass-card feedback-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    noValidate
                >
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="fb-name">{t('feedback.form.name')}</label>
                            <input
                                id="fb-name"
                                type="text"
                                className={`form-input${errors.name ? ' error' : ''}`}
                                value={form.name}
                                onChange={handleChange('name')}
                                placeholder={t('feedback.form.name')}
                                required
                                autoComplete="name"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="fb-email">{t('feedback.form.email')}</label>
                            <input
                                id="fb-email"
                                type="email"
                                className={`form-input${errors.email ? ' error' : ''}`}
                                value={form.email}
                                onChange={handleChange('email')}
                                placeholder={t('feedback.form.email')}
                                required
                                autoComplete="email"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fb-type">{t('feedback.form.type')}</label>
                        <select
                            id="fb-type"
                            className="form-input"
                            value={form.type}
                            onChange={handleChange('type')}
                        >
                            {['general', 'suggestion', 'bug', 'compliment'].map((tp) => (
                                <option key={tp} value={tp}>{t(`feedback.form.types.${tp}`)}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fb-message">{t('feedback.form.message')}</label>
                        <textarea
                            id="fb-message"
                            className={`form-input${errors.message ? ' error' : ''}`}
                            value={form.message}
                            onChange={handleChange('message')}
                            placeholder={t('feedback.form.message')}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                        {loading ? t('feedback.form.submitting') : t('feedback.form.submit')}
                    </button>

                    {status && (
                        <div className={`status-message ${status}`}>
                            {t(`feedback.form.${status}`)}
                        </div>
                    )}
                </motion.form>
            </div>
        </SectionWrapper>
    );
}
