import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";

export default function CoupleSection({ brideName, groomName, brideFamily, groomFamily, brideUncle }) {
  return (
    <section className="couple section">
      <p className="eyebrow gold">THE COUPLE</p>
      <h2>With love & gratitude</h2>
      <div className="couple-grid">
        <ScrollReveal as="article" className="person-card">
          <p className="person-role">THE BRIDE</p>
          <h3>{brideName}</h3>
          <p className="family-line">{brideFamily}</p>
          {brideUncle ? <p className="family-line family-uncle">{brideUncle}</p> : null}
        </ScrollReveal>
        <div className="ampersand">&</div>
        <ScrollReveal as="article" className="person-card">
          <p className="person-role">THE GROOM</p>
          <h3>{groomName}</h3>
          <p className="family-line">{groomFamily}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}