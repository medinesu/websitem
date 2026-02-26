import { useTranslation } from 'react-i18next';
import { HiOutlineMail } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className="footer" role="contentinfo">
            <div className="container">
                <div className="footer-socials">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FaGithub />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <FaLinkedin />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                        <FaTwitter />
                    </a>
                    <a href="mailto:efemedinesultan@gmail.com" aria-label="Email">
                        <HiOutlineMail />
                    </a>
                </div>

                <div className="footer-text">
                    <p className="footer-name">Medine Sultan</p>
                    <p>&copy; {year} {t('footer.rights')}</p>
                    <p>{t('footer.built')}</p>
                </div>
            </div>
        </footer>
    );
}
