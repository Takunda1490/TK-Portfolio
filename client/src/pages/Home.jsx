import { useState, useEffect } from "react";
import { fetchProfile, fetchSocialLinks } from "../api";
import { FALLBACK_SOCIAL_LINKS } from "../fallbackSocialLinks";
import { NavLink } from "react-router-dom";
import Skeleton from "../components/Skeleton";
import {
  SkeletonLine,
  SkeletonCircle,
  SkeletonBlock,
} from "../components/Skeleton";
import ErrorState from "../components/ErrorState";
import {
  FaEnvelope,
  FaPhone,
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaGithub,
} from "react-icons/fa";
import Projects from "./Projects";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";

const ICON_MAP = {
  Mail: FaEnvelope,
  mail: FaEnvelope,
  Phone: FaPhone,
  phone: FaPhone,
  Call: FaPhoneAlt,
  call: FaPhoneAlt,
  Whatsapp: FaWhatsapp,
  whatsapp: FaWhatsapp,
  Instagram: FaInstagram,
  instagram: FaInstagram,
  Linkedin: FaLinkedin,
  linkedin: FaLinkedin,
  Facebook: FaFacebook,
  facebook: FaFacebook,
  Github: FaGithub,
  github: FaGithub,
};

const TITLES = [
  "Web Developer",
  "Mobile Developer",
  "Graphic Designer",
  "UI/UX Designer",
  "Audio Designer",
  "Web Manager",
];

function SocialIcon({ iconName }) {
  // Normalize: trim, capitalize first letter
  const normalized =
    iconName?.charAt(0).toUpperCase() + iconName?.slice(1).toLowerCase();
  const Icon = ICON_MAP[normalized] || ICON_MAP[iconName] || FaEnvelope;
  return <Icon size={20} />;
}

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [socialLinks, setSocialLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [titleVisible, setTitleVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleVisible(false);
      setTimeout(() => {
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
        setTitleVisible(true);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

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
          setSocialLinks(
            links && links.length > 0 ? links : FALLBACK_SOCIAL_LINKS,
          );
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
        <div className="skeleton-home-row">
          <div className="skeleton-home-content">
            <SkeletonCircle size={56} />
            <SkeletonLine width="40%" />
            <SkeletonLine width="70%" />
            <SkeletonBlock width="100%" height={60} />
            <div className="btn-box">
              <SkeletonBlock width="120px" height={40} />
              <SkeletonBlock width="120px" height={40} />
              <SkeletonBlock width="160px" height={40} />
            </div>
          </div>

          <div className="skeleton-home-img">
            <div className="skeleton-home-img-dots" />
          </div>
        </div>

        <div className="skeleton-home-sci">
          {[0, 1, 2, 3].map((i) => (
            <SkeletonBlock key={i} width="40px" height="40px" />
          ))}
        </div>
      </section>
    );
  }

  const avatarSrc = profile?.avatar_url || "/images/profile2-centre.jpg";

  return (
    <>
      <section className="home">
        <div className="home-row">
          <div className="home-content">
            <h1>
              Hi, I am <span className="accent">{profile?.name || "TK"}!</span>
            </h1>
            <h3
              className={`cycling-title ${titleVisible ? "visible" : "hidden"}`}
            >
              {TITLES[titleIndex]}
            </h3>{" "}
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
            <div className="orbit-dot orbit-dot-1" />
            <div className="orbit-dot orbit-dot-2" />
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

        <div>
          <NavLink to="/services" className="btn btn-outline">
            View All Services
          </NavLink>
        </div>
      </section>

      <br className="separation" />
      <div>
        <Projects />
      </div>
      <br className="separation" />

      <div>
        <Services />
      </div>
      <br className="separation" />

      <div>
        <About />
      </div>
      <br className="separation" />

      <div>
        <Contact />
      </div>
    </>
  );
}
