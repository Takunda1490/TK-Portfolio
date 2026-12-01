import { FALLBACK_SOCIAL_LINKS } from '../fallbackSocialLinks';
import {
  FaEnvelope,
  FaPhone,
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaGithub,
} from 'react-icons/fa';

const ICON_MAP = {
  Mail: FaEnvelope,
  Phone: FaPhone,
  Call: FaPhoneAlt,
  Whatsapp: FaWhatsapp,
  Instagram: FaInstagram,
  Linkedin: FaLinkedin,
  Facebook: FaFacebook,
  Github: FaGithub,
};

function SocialIcon({ iconName }) {
  const Icon = ICON_MAP[iconName] || FaEnvelope;
  return <Icon size={20} />;
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span className="footer-brand">TK Portfolio</span>
        <div className="footer-social">
          {FALLBACK_SOCIAL_LINKS.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              aria-label={link.platform}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <SocialIcon iconName={link.icon} />
            </a>
          ))}
        </div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} TK. Built with React + Vite.
        </p>
      </div>
    </footer>
  );
}
