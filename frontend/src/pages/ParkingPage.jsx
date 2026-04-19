import { useEventData } from "../context/EventContext";

export default function ParkingPage() {
  const { live, status } = useEventData();

  if (status === "loading" || !live) {
    return <div className="loading-state">Loading parking intelligence...</div>;
  }

  return (
    <div className="page-stack">
      <section className="card card--hero">
        <p className="eyebrow">Smart Parking and Entry</p>
        <h2>{live.analytics.recommendedGate} is the best current arrival gate.</h2>
        <p className="muted">Parking allocation is synchronized with crowd density so incoming attendees can be routed to the fastest gate and least congested walkway.</p>
      </section>

      <section className="card">
        <p className="section-title">Parking Availability</p>
        <div className="parking-grid">
          {live.parking.map((slot) => (
            <article key={slot.id} className="parking-card">
              <div>
                <strong>{slot.zone}</strong>
                <p>{slot.gate}</p>
              </div>
              <h3>{slot.available}</h3>
              <span>of {slot.total} spaces free</span>
              <p>{slot.guidance}</p>
              <small>{slot.walking_minutes} minute walk</small>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
