export default function MetricCard({ label, value, helper, tone = "teal" }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <p>{label}</p>
      <h3>{value}</h3>
      <span>{helper}</span>
    </article>
  );
}
