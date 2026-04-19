import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEventData } from "../context/EventContext";

const links = [
  { to: "/", label: "Overview" },
  { to: "/navigation", label: "Navigation" },
  { to: "/services", label: "Queues" },
  { to: "/parking", label: "Parking" },
  { to: "/admin", label: "Admin", adminOnly: true }
];

export default function ShellLayout({ children }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { lastUpdated, socketState } = useEventData();

  const availableLinks = links.filter((link) => !link.adminOnly || user?.role === "admin");

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-brand" style={{ flexDirection: 'row', gap: '12px', alignItems: 'center' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--teal), var(--navy))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>S</div>
          <h1 style={{ fontSize: '1.2rem', margin: 0 }}>StadiumOps AI</h1>
        </div>

        <nav className="header-nav">
          {availableLinks.map((link) => (
            <Link key={link.to} to={link.to} className={location.pathname === link.to ? "nav-link nav-link--active" : "nav-link"}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span className="small" style={{ color: 'var(--navy)', fontWeight: '500' }}>
              {user?.name} · <span className="muted">{user?.role === "admin" ? "Admin" : "Attendee"}</span>
            </span>
            <button type="button" className="primary-button" style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '0.9rem' }} onClick={logout}>Sign out</button>
          </div>
        </div>
      </header>

      <div className="shell">
        <div className="main-panel">
          {children}
        </div>
      </div>

      <footer className="app-footer">
        <div className="status-chip">
          <span className={`status-dot status-dot--${socketState === "live" ? "green" : socketState === "error" ? "red" : "amber"}`} />
          {socketState === "live" ? "WebSocket Live" : socketState === "error" ? "Realtime Error" : "Realtime Syncing"}
        </div>
        <p className="muted small">{lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString()}` : "Waiting for first sync"}</p>
      </footer>
    </div>
  );
}
