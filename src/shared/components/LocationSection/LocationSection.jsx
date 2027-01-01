import ScrollReveal from "../ScrollReveal/ScrollReveal.jsx";

export default function LocationSection({
  eyebrow,
  title,
  venueName,
  address,
  mapHref,
  className = "section venue",
}) {
  return (
    <ScrollReveal as="section" className={className}>
      <p className="eyebrow gold">{eyebrow}</p> 
      <h2>{title}</h2>
      <div className="venue-card">
        <div className="venue-icon">⌖</div>
        <h3>{venueName}</h3>
        <p>{address}</p>
        <a className="outline-link" href={mapHref} target="_blank" rel="noopener noreferrer">
          Get directions ↗
        </a>
      </div>
    </ScrollReveal>
  );
}