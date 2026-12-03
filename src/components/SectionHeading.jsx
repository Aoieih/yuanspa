function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading ${centered ? "text-center" : ""}`}>
      <span className="section-eyebrow">{eyebrow}</span>

      <h2 className="section-title">{title}</h2>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;