import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";

export default function IntroSection() {
  return (
    <ScrollReveal as="section" className="section intro" id="invitation">
      <p className="eyebrow gold">A BLESSED BEGINNING</p>
      <h2>Two hearts, one beautiful journey</h2>
      <p className="body-copy">
        With the blessings of Allah and our beloved families, we would be honoured by your presence as we
        begin this new chapter together.
      </p>
      <div className="bismillah">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا</div>
      <p className="verse-note">“And He created for you spouses…” · Qur’an 30:21 (excerpt)</p>
    </ScrollReveal>
  );
}