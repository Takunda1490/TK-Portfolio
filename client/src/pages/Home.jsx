import { useState, useEffect } from 'react';
import { fetchProfile, fetchSocialLinks } from '../api';
import { FALLBACK_SOCIAL_LINKS } from '../fallbackSocialLinks';
import Skeleton from '../components/Skeleton';
import {
  SkeletonLine,
  SkeletonCircle,
  SkeletonBlock,
} from '../components/Skeleton';
import ErrorState from '../components/ErrorState';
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

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [socialLinks, setSocialLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [prof, links] = await Promise.all([
          fetchProfile(),
          fetchSocialLinks().catch(() => []),
        ]);
        if (!cancelled) {
          setProfile(prof);
          setSocialLinks(links && links.length > 0 ? links : FALLBACK_SOCIAL_LINKS);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setProfile(null);
          setSocialLinks(FALLBACK_SOCIAL_LINKS);
          setError(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section className="home home-loading">
        <div className="home-content">
          <SkeletonCircle size={56} />
          <SkeletonLine width="40%" />
          <SkeletonLine width="70%" />
          <SkeletonBlock width="100%" height={60} />
          <div className="btn-box">
            <SkeletonBlock width="120px" height={40} />
            <SkeletonBlock width="120px" height={40} />
          </div>
        </div>
        <div className="home-sci">
          {[0, 1, 2].map((i) => (
            <SkeletonBlock key={i} width="40px" height="40px" />
          ))}
        </div>
        <div className="home-imgHover">
          <div className="img-item">
            <SkeletonCircle size={300} />
          </div>
        </div>
      </section>
    );
  }

  const avatarSrc = profile?.avatar_url || '/images/profile2-centre.jpg';

  return (
    <section className="home">
      <div className="home-row">
        <div className="home-content">
        <h1>
          Hi, I am <span className="accent">{profile?.name || "TK"}!</span>
        </h1>
        <h3>{profile?.title || "Web Developer"}</h3>
        <p>{profile?.bio}</p>
        <div className="btn-box">
          <a href="#" className="btn btn-primary">
            Hire Me
          </a>
          <a
            href={profile?.resume_url || "#"}
            className="btn btn-outline"
            download
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="home-imgHover">
        <div className="img-item">
          <img
            src={avatarSrc}
            alt={`${profile?.name || "TK"} portrait`}
            className="profile-img"
            onError={(e) => {
              e.target.src = "/images/profile2-centre.jpg";
            }}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
    <div className="home-sci">
        {socialLinks.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            aria-label={link.platform}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon iconName={link.icon} />
          </a>
        ))}
      </div>
    </section>
  );
}

