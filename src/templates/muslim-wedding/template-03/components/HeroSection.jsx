import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import video from "../assets/hv.mp4";
export default function HeroSection({ brideName, groomName, weddingDateLabel, onOpenInvite, heroEyebrow }) {
  return (
    <section className="hero" id="home">
      <video src={video} autoPlay muted loop className="hero-video" />
      <ScrollReveal as="div" className="hero-frame">
        <p className="eyebrow">{heroEyebrow}</p>
        <p className="arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <h1>
          <span>{brideName}</span>
          <i>&</i>
          <span>{groomName}</span>
        </h1>
        <p className="hero-date">{weddingDateLabel}</p>
      </ScrollReveal>
      <p className="scroll-hint">SCROLL DOWN</p>
    </section>
  );
}