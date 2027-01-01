import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import bgImage from '../../../hindu-wedding/template-02/assets/bg-1.webp';
import hero1 from '../../../hindu-wedding/template-02/assets/hero1.png';
import hero2 from '../../../hindu-wedding/template-02/assets/hero2.webp';
import lamp from '../../../hindu-wedding/template-02/assets/lamp.png';


export default function HeroSection({ brideName, groomName, weddingDateLabel, onOpenInvite, heroEyebrow }) {
  return (
    <section className="hero" id="home">
      <img className="bghero" src={bgImage} alt="" />
      <ScrollReveal as="div" className="hero-frame">
        <img className="hero1-img" src={hero1} alt="" />
        <p className="eyebrow">{heroEyebrow}</p>
        <h1>
          <span>{brideName}</span>
          <i>&</i>
          <span>{groomName}</span>
        </h1>
          <img className="hero2-img" src={hero2} alt="" />
          <p className="invite-line">Are Getting Married</p>
      </ScrollReveal>
      <p className="scroll-hint">SCROLL DOWN</p>
                  <div className="lampdiv">
                <img className="lamp left" src={lamp} alt="" />
                <img className="lamp right" src={lamp} alt="" />
                <img className="lamp small-right" src={lamp} alt="" />
            </div>
    </section>
  );
}