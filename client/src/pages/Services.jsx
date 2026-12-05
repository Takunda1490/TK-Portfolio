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
      "Custom websites and full-stack web applications built with React, Node.js, and modern tooling. From landing pages to complex dashboards.",
    icon: "🌐",
  },
  {
    id: "svc-ui-ux",
    title: "UI/UX Design",
    description:
      "User-centered interface and experience design. Wireframes, prototypes, and pixel-perfect implementations that feel intuitive.",
    icon: "🧑‍💻",
  },
  {
    id: "svc-api",
    title: "API Integration",
    description:
      "Third-party API integration and custom REST API development. Connect your app to payment gateways, social platforms, and more.",
    icon: "🖥️",
  },
  {
    id: "svc-mobile",
    title: "Mobile-Responsive Design",
    description:
      "Responsive layouts that look great on every device — from phones to large desktop screens.",
    icon: "📱",
  },
  {
    id: "svc-performance",
    title: "Performance Optimization",
    description:
      "Speed up your existing site with code splitting, lazy loading, image optimization, and caching strategies.",
    icon: "⚡",
  },
  {
    id: "svc-deployment",
    title: "Deployment & DevOps",
    description:
      "CI/CD pipelines, Docker containerization, and cloud deployment on platforms like Render, Cloudflare Pages, and Vercel.",
    icon: "☁️",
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

  if (loading) {
    return (
      <section className="page services">
        <div className="container">
          <h2>Services</h2>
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

  const activeServices = services.length > 0 ? services : PLACEHOLDER_SERVICES;

  return (
    <section className="page services">
      <div className="container">
        <h2>Services</h2>
        <p className="services-intro">
          Here is what I can help you with.
        </p>
        <div className="services-grid">
          {activeServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
