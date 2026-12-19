function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading__meta">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

export default SectionHeading;
