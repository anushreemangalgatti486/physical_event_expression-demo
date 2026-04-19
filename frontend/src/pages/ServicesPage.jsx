import { useEventData } from "../context/EventContext";

export default function ServicesPage() {
  const { live, status } = useEventData();

  if (status === "loading" || !live) {
    return <div className="loading-state">Loading queue management...</div>;
  }

  return (
    <div className="page-stack">
      <section className="card">
        <p className="section-title">Real-Time Queue Management</p>
        <div className="table-list">
          {live.queueStatus.map((queue) => (
            <div key={queue.id} className="table-row">
              <div>
                <strong>{queue.name}</strong>
                <p>{queue.service_type}</p>
              </div>
              <div className="table-row__meta">
                <strong>{queue.wait_time} min</strong>
                <span className={`trend trend--${queue.trend}`}>{queue.trend}</span>
                <p>{queue.prebook_available ? "Pre-book enabled" : "Walk-up only"}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Pre-book Food and Services</p>
          <div className="info-stack">
            {live.prebookOptions.map((option) => (
              <div key={option.id} className="info-item">
                <strong>{option.item}</strong>
                <p>{option.pickup_point}</p>
                <span>{option.ready_in}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <p className="section-title">Fast Entry Strategy</p>
          <div className="info-stack">
            <div className="info-item info-item--info">
              <strong>QR entry</strong>
              <p>Use the QR fast lane at Gate 2 for touchless validation and reduced queue friction.</p>
            </div>
            <div className="info-item info-item--warning">
              <strong>Queue control</strong>
              <p>Shift halftime demand toward express counters and notify users to pick up pre-orders outside the peak 15-minute window.</p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
