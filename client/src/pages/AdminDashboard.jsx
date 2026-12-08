import { useState, useEffect } from "react";
import { useToast } from "../components/ToastContext";
import { fetchMe } from "../api";
import { SkeletonLine, SkeletonBlock } from "../components/Skeleton";

export default function AdminDashboard() {
  const { showToast } = useToast();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me = await fetchMe();
        if (!cancelled) setUser(me);
      } catch {
        if (!cancelled)
          showToast({
            type: "error",
            message: "Session expired. Please log in again.",
            persistent: true,
          });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [showToast]);

  if (loading) {
    return (
      <section className="admin-section">
        <div className="container skeleton-admin-dashboard">
          <SkeletonLine width="30%" />
          <SkeletonLine width="50%" />
          <div className="skeleton-admin-dashboard-card">
            <SkeletonLine width="60%" />
            <SkeletonLine width="40%" />
            <SkeletonBlock width="100%" height={20} />
          </div>
          <div className="skeleton-admin-dashboard-card">
            <SkeletonLine width="40%" />
            <ul className="skeleton-admin-list">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="skeleton-admin-list-item">
                  <div className="skeleton-admin-list-item-cover" />
                  <div className="skeleton-admin-list-item-info">
                    <SkeletonLine width="70%" />
                    <SkeletonLine width="50%" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <section className="admin-section">
      <div className="container">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Welcome, {user.email}</h3>
            <br className="separation" />
            <p>
              Role: <strong>{user.role}</strong>
            </p>
          </div>
          <div className="dashboard-card">
            <h3>Manage</h3>
            <br className="separation" />
            <ul className="manage-list">
              <li>Projects</li>
              <li>Services</li>
              <li>Skills</li>
              <li>Social Links</li>
              <li>Messages</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
