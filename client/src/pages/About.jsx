import { useState, useEffect } from 'react';
import { fetchProfile, fetchSkills } from '../api';
import Skeleton from '../components/Skeleton';
import {
  SkeletonLine,
  SkeletonBlock,
} from '../components/Skeleton';
import SkillItem from '../components/SkillItem';
import ErrorState from '../components/ErrorState';

/* ---------- Placeholder content (shown when API is unavailable) ---------- */
const PLACEHOLDER_PROFILE = {
  name: 'Takunda Garah',
  title: 'Full-Stack Web Developer',
  bio: `Hi, I'm Takunda Garah — a passionate full-stack web developer based in Zimbabwe. I love building clean, accessible, and performant web applications with React, Node.js, and modern frontend tooling. When I'm not coding, you can find me exploring new frameworks or technologies.`,
  resume_url: null,
  avatar_url: '/images/profile2-centre.jpg',
};

const PLACEHOLDER_SKILLS = {
  Frontend: [
    { id: 'frontend-1', name: 'React', level: 90 },
    { id: 'frontend-2', name: 'Tailwind CSS', level: 80 },
    { id: 'frontend-3', name: 'HTML5 / CSS3', level: 85 },
    { id: 'frontend-4', name: 'JavaScript (ES6+)', level: 88 },
    { id: 'frontend-5', name: 'Bootstrap CSS', level: 82 },
  ],
  Backend: [
    { id: 'backend-1', name: 'Node.js', level: 80 },
    { id: 'backend-2', name: 'Express', level: 75 },
    { id: 'backend-3', name: 'PostgreSQL', level: 70 },
    { id: 'backend-4', name: 'REST APIs', level: 80 },
    { id: 'backend-5', name: 'C#', level: 75 },
    { id: 'backend-6', name: 'ASP.NET', level: 70 },
    { id: 'backend-7', name: 'PHP', level: 70 },
    { id: 'backend-8', name: 'Laravel', level: 65 },
    { id: 'backend-9', name: 'MySQL', level: 75 },
    { id: 'backend-10', name: 'Python', level: 70 },
    { id: 'backend-11', name: 'MongoDB', level: 70 },
  ],
  Tools: [
    { id: 'tools-1', name: 'Git', level: 85 },
    { id: 'tools-2', name: 'Vite', level: 80 },
  ],
};

export default function About() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usePlaceholder, setUsePlaceholder] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [prof, skillsData] = await Promise.all([
          fetchProfile(),
          fetchSkills(),
        ]);
        if (!cancelled) {
          setProfile(prof);
          setSkills(skillsData || {});
          setError(null);
          setUsePlaceholder(false);
        }
      } catch (err) {
        if (!cancelled) {
          setUsePlaceholder(true);
          setProfile(PLACEHOLDER_PROFILE);
          setSkills(PLACEHOLDER_SKILLS);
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
      <section className="page about about-loading">
        <div className="container">
          <SkeletonLine width="30%" />
          <SkeletonLine width="60%" />
          <SkeletonBlock width="100%" height={120} />
          <div className="skills-loading">
            {Object.entries({ Frontend: [], Backend: [], Database: [], Tools: [] }).map(
              ([cat]) => (
                <div key={cat} className="skill-category-loading">
                  <SkeletonLine width="40%" />
                  {[0, 1, 2].map((i) => (
                    <SkeletonBlock key={i} width="60%" height={8} />
                  ))}
                </div>
              )
            )}
          </div>
          <SkeletonBlock width="200px" height={40} />
        </div>
      </section>
    );
  }

  if (error && !usePlaceholder) {
    return (
      <section className="page about">
        <div className="container">
          <ErrorState message={error} />
        </div>
      </section>
    );
  }

  const activeProfile = profile || PLACEHOLDER_PROFILE;
  const activeSkills = skills || PLACEHOLDER_SKILLS;
  const categories = Object.entries(activeSkills || {});

  return (
    <section className="page about">
      <div className="container">
        <h2>About Me</h2>
        <p>{activeProfile.bio}</p>

        {categories.length > 0 && (
          <div className="skills-section">
            <h3>Skills</h3>
            {categories.map(([category, items]) => (
              <div key={category} className="skill-category">
                <h4>{category}</h4>
                {items.map((skill) => (
                  <SkillItem key={skill.id} skill={skill} />
                ))}
              </div>
            ))}
          </div>
        )}

        {activeProfile.resume_url && (
          <a
            href={activeProfile.resume_url}
            className="btn btn-primary"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Download Resume
          </a>
        )}
        {!activeProfile.resume_url && (
          <p className="placeholder-note">
            Resume coming soon! Feel free to reach out via the contact page.
          </p>
        )}
      </div>
    </section>
  );
}

