export default function FeatureCard({ feature }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <i className={`bi ${feature.icon}`}></i>
      </div>
      <h3 className="feature-title">{feature.title}</h3>
      <p className="feature-desc">{feature.shortDesc}</p>
    </div>
  );
}
