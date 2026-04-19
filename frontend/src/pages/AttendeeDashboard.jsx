import { useState } from "react";
import MetricCard from "../components/MetricCard";
import { useAuth } from "../context/AuthContext";
import { useEventData } from "../context/EventContext";

export default function AttendeeDashboard() {
  const { user } = useAuth();
  const { attendee, submitFeedback, status } = useEventData();
  const [feedback, setFeedback] = useState({ rating: 5, comments: "", zone: "General" });
  const [message, setMessage] = useState("");

  if (status === "loading" || !attendee) {
    return <div className="loading-state">Loading attendee dashboard...</div>;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    await submitFeedback(feedback);
    setFeedback({ rating: 5, comments: "", zone: "General" });
    setMessage("Feedback shared with the event operations team.");
  };

  return (
    <div className="page-stack">
      <section className="hero card card--hero">
        <div>
          <p className="eyebrow">Attendee Mobile Dashboard</p>
          <h2>Welcome back, {user?.name}</h2>
          <p className="muted">{attendee.smartNavigation.primary}</p>
          <div className="chip-row">
            <span className="status-chip">Seat {attendee.attendee.seat_no}</span>
            <span className="status-chip">{attendee.attendee.gate}</span>
            <span className="status-chip">Parking {attendee.attendee.parking_zone}</span>
          </div>
        </div>
        <div className="hero-ticket">
          <p className="eyebrow">QR Fast Entry</p>
          <h3>{attendee.ticket.ticket_id}</h3>
          <strong>{attendee.ticket.qr_code}</strong>
          <p>Touchless validation lane is active now.</p>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard label="Average Wait" value={`${attendee.kpis.averageWaitTime} min`} helper="Live queue average across venue" />
        <MetricCard label="Crowded Zones" value={attendee.kpis.crowdedZones} helper="Areas needing reroute" tone="rose" />
        <MetricCard label="Parking Free" value={attendee.kpis.availableParking} helper="Remaining nearby spaces" tone="green" />
        <MetricCard label="Notifications" value={attendee.kpis.notifications} helper="Live attendee updates" tone="amber" />
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">AI Route Guidance</p>
          <div className="info-stack">
            <div className="info-item">
              <strong>Primary recommendation</strong>
              <p>{attendee.smartNavigation.primary}</p>
            </div>
            <div className="info-item">
              <strong>Alternate path</strong>
              <p>{attendee.smartNavigation.alternate}</p>
            </div>
            <div className="info-item">
              <strong>Emergency route</strong>
              <p>{attendee.smartNavigation.evacuation}</p>
            </div>
          </div>
        </article>

        <article className="card">
          <p className="section-title">Live Schedule</p>
          <div className="timeline">
            {attendee.schedule.map((item) => (
              <div key={item.id} className="timeline-item">
                <span className={`timeline-badge timeline-badge--${item.status}`}>{item.status}</span>
                <div>
                  <strong>{item.time}</strong>
                  <p>{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Notifications</p>
          <div className="info-stack">
            {attendee.notifications.map((item) => (
              <div key={item.id} className={`info-item info-item--${item.level === "warning" ? "warning" : "info"}`}>
                <strong>{item.message}</strong>
                <p>{new Date(item.time).toLocaleTimeString()}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="section-title">Ask the Assistant</p>
          <div className="prompt-list">
            {attendee.chatbotPrompts.map((prompt) => (
              <button key={prompt} type="button" className="prompt-pill">{prompt}</button>
            ))}
          </div>
        </article>
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Queue Snapshot</p>
          <div className="table-list">
            {attendee.queueStatus.map((queue) => (
              <div key={queue.id} className="table-row">
                <div>
                  <strong>{queue.name}</strong>
                  <p>{queue.service_type}</p>
                </div>
                <div className="table-row__meta">
                  <strong>{queue.wait_time} min</strong>
                  <span className={`trend trend--${queue.trend}`}>{queue.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="section-title">Share Feedback</p>
          <form className="feedback-form" onSubmit={handleSubmit}>
            <label>
              Rating
              <select value={feedback.rating} onChange={(event) => setFeedback((current) => ({ ...current, rating: Number(event.target.value) }))}>
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Critical issue</option>
              </select>
            </label>
            <label>
              Zone
              <input value={feedback.zone} onChange={(event) => setFeedback((current) => ({ ...current, zone: event.target.value }))} />
            </label>
            <label>
              Comments
              <textarea rows="4" value={feedback.comments} onChange={(event) => setFeedback((current) => ({ ...current, comments: event.target.value }))} placeholder="Tell the team what improved or slowed your experience." />
            </label>
            <button type="submit" className="primary-button">Submit feedback</button>
            {message && <p className="success-text">{message}</p>}
          </form>
        </article>
      </section>
    </div>
  );
}
