export default function SectionTitle({ label, title, desc, align = "center" }) {
  const centered = align === "center";
  return (
    <div className={`section-head ${centered ? "text-center" : ""}`}>
      {label && <span className="section-label">{label}</span>}
      <h2 className="section-title">{title}</h2>
      {desc && (
        <p className={`section-desc ${centered ? "mx-auto" : ""}`}>{desc}</p>
      )}
    </div>
  );
}
