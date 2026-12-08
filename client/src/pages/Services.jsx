import { useState, useEffect } from 'react';
import { fetchServices } from '../api';
import Skeleton from '../components/Skeleton';
import { SkeletonBlock } from '../components/Skeleton';
import ServiceCard from '../components/ServiceCard';
import ErrorState from '../components/ErrorState';

const PLACEHOLDER_SERVICES = [
  {
    id: "svc-web-dev",
    title: "Web Development",
    description:
      "Custom websites and full-stack web applications built with React, Node.js, and modern tooling.",
    icon: "code",
  },
  {
    id: "svc-ui-ux",
    title: "UI/UX Design",
    description:
      "User-centered interface and experience design. Wireframes, prototypes, and pixel-perfect implementations.",
    icon: "design",
  },
  {
    id: "svc-api",
    title: "API Integration",
    description:
      "Third-party API integration and custom REST API development. Connect payment gateways, social platforms, and more.",
    icon: "api",
  },
  {
    id: "svc-mobile",
    title: "Mobile-Responsive Design",
    description:
      "Responsive layouts that look great on every device — from phones to large desktop screens.",
    icon: "mobile",
  },
  {
    id: "svc-performance",
    title: "Performance Optimization",
    description:
      "Speed up your existing site with code splitting, lazy loading, image optimization, and caching strategies.",
    icon: "performance",
  },
  {
    id: "svc-deployment",
    title: "Deployment & DevOps",
    description:
      "CI/CD pipelines, Docker containerization, and cloud deployment on Render, Cloudflare Pages, and Vercel.",
    icon: "deployment",
  },
    {
    id: 'svc-poster-flyer',
    title: 'Poster and Flyer Design',
    description:
      'Eye-catching posters and flyers for events, promotions, and print campaigns.',
    icon: 'poster',
  },
  {
    id: 'svc-audio-producer',
    title: 'Audio Producer',
    description:
      'Audio production, editing, and sound design for podcasts, music, and multimedia.',
    icon: 'audio',
  },
  {
    id: 'svc-database-management',
    title: 'Database Management',
    description:
      'Database design, optimization, and management for web applications.',
    icon: 'database',
  },
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usePlaceholder, setUsePlaceholder] = useState(false);

useEffect(() => {
  let cancelled = false;
  async function load() {
    try {
      const data = await fetchServices();
      if (!cancelled) {
        if (data && data.length > 0) {
          setServices(data);
          setUsePlaceholder(false);
        } else {
          setServices(PLACEHOLDER_SERVICES);
          setUsePlaceholder(true);
        }
        setError(null);
      }
    } catch (err) {
      if (!cancelled) {
        setUsePlaceholder(true);
        setServices(PLACEHOLDER_SERVICES);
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

  const activeServices = services.length > 0 ? services : PLACEHOLDER_SERVICES;

    if (loading) {
      return (
        <section className="page services">
          <div className="container">
            <div className="page-header">
              <SkeletonLine width="30%" />
              <SkeletonLine width="60%" />
            </div>
            <div className="services-grid services-grid-loading">
              {[0, 1, 2].map((i) => (
                <div key={i} className="service-card service-card-skeleton">
                  <SkeletonBlock width="48px" height="48px" />
                  <SkeletonBlock width="60%" height={20} />
                  <SkeletonBlock width="100%" height={96} />
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

  if (error) {
    return (
      <section className="page services">
        <div className="container">
          <h2>Services</h2>
          <ErrorState message={error} />
        </div>
      </section>
    );
  }

  return (
    <section className="services">
      <div className="container">
        <h2>Services</h2>
        <p className="services-intro">Here is what I can help you with.</p>
        <div className="services-grid">
          {activeServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
