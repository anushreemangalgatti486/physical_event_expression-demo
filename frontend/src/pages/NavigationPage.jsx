import { useEventData } from "../context/EventContext";

export default function NavigationPage() {
  const { live, status } = useEventData();

  if (status === "loading" || !live) {
    return <div className="loading-state">Loading smart navigation...</div>;
  }

  return (
    <div className="page-stack">
      <section className="card">
        <p className="section-title">Interactive Crowd Map</p>
        <div className="heatmap-grid">
          {live.crowdData.map((zone) => (
            <article key={zone.id} className={`heatmap-zone heatmap-zone--${zone.flow_state}`}>
              <strong>{zone.location}</strong>
              <span>{zone.density_level}% density</span>
              <p>{zone.flow_state}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="two-column">
        <article className="card">
          <p className="section-title">Route Suggestions</p>
          <div className="info-stack">
            <div className="info-item">
              <strong>Fastest entry</strong>
              <p>{live.routeSuggestions.primary}</p>
            </div>
            <div className="info-item">
              <strong>Alternate route</strong>
              <p>{live.routeSuggestions.alternate}</p>
            </div>
          </div>
        </article>

        <article className="card">
          <p className="section-title">AI Congestion Prediction</p>
          <div className="info-item info-item--info">
            <strong>Predicted next trend</strong>
            <p>{live.analytics.aiPrediction}</p>
          </div>
          <div className="bar-list">
            {live.crowdData.map((zone) => (
              <div key={zone.id} className="bar-row">
                <span>{zone.location}</span>
                <div className="bar-track">
                  <div className={`bar-fill bar-fill--${zone.flow_state}`} style={{ width: `${zone.density_level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
