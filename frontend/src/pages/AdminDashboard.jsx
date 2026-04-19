import { useState } from "react";
import MetricCard from "../components/MetricCard";
import { useEventData } from "../context/EventContext";

export default function AdminDashboard() {
  const { admin, publishAlert, status } = useEventData();
  const [alertForm, setAlertForm] = useState({ title: "", message: "", priority: "medium" });
  const [message, setMessage] = useState("");

  if (status === "loading" || !admin) {
    return <div className="loading-state">Loading admin command center...</div>;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    await publishAlert(alertForm);
    setAlertForm({ title: "", message: "", priority: "medium" });
    setMessage("Alert sent to the live operations feed.");
  };

  return (
    <div className="page-stack">
      <section className="metrics-grid">
        <MetricCard label="Staff Online" value={admin.operations.staffOnline} helper="Security, facilities, and guest services" />
        <MetricCard label="Evac Teams Ready" value={admin.operations.evacuationTeamsReady} helper="Emergency routing squads staged" tone="green" />
        <MetricCard label="Queues Over SLA" value={admin.operations.queuesOverThreshold} helper="Queues above 15 minutes" tone="rose" />
        <MetricCard label="Wearables Pilot" value="Active" helper={admin.operations.wearableTracking} tone="amber" />
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Event Coordination Dashboard</p>
          <div className="info-stack">
            {admin.alerts.map((alert) => (
              <div key={alert.id} className={`info-item info-item--${alert.priority === "high" ? "warning" : "info"}`}>
                <strong>{alert.title}</strong>
                <p>{alert.message}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="section-title">Send Notification</p>
          <form className="feedback-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input value={alertForm.title} onChange={(event) => setAlertForm((current) => ({ ...current, title: event.target.value }))} />
            </label>
            <label>
              Message
              <textarea rows="4" value={alertForm.message} onChange={(event) => setAlertForm((current) => ({ ...current, message: event.target.value }))} />
            </label>
            <label>
              Priority
              <select value={alertForm.priority} onChange={(event) => setAlertForm((current) => ({ ...current, priority: event.target.value }))}>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
            <button type="submit" className="primary-button">Publish alert</button>
            {message && <p className="success-text">{message}</p>}
          </form>
        </article>
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Incidents</p>
          <div className="table-list">
            {admin.incidents.map((incident) => (
              <div key={incident.id} className="table-row">
                <div>
                  <strong>{incident.title}</strong>
                  <p>{incident.zone}</p>
                </div>
                <div className="table-row__meta">
                  <strong>{incident.severity}</strong>
                  <span>{incident.status}</span>
                  <p>{incident.owner}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="section-title">Analytics</p>
          <div className="info-stack">
            <div className="info-item">
              <strong>Average wait time</strong>
              <p>{admin.analytics.averageWaitTime} minutes</p>
            </div>
            <div className="info-item">
              <strong>Satisfaction score</strong>
              <p>{admin.analytics.satisfactionScore} / 5</p>
            </div>
            <div className="info-item">
              <strong>Peak congestion times</strong>
              <p>{admin.analytics.peakCongestionTimes.join(", ")}</p>
            </div>
            <div className="info-item info-item--info">
              <strong>Prediction engine</strong>
              <p>{admin.analytics.aiPrediction}</p>
            </div>
          </div>
        </article>
      </section>

      <section className="card">
        <p className="section-title">Fan Feedback Stream</p>
        <div className="table-list">
          {admin.feedback.map((item) => (
            <div key={item.id} className="table-row">
              <div>
                <strong>{item.rating} / 5</strong>
                <p>{item.comments}</p>
              </div>
              <div className="table-row__meta">
                <strong>{item.zone}</strong>
                <span>{new Date(item.created_at).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
