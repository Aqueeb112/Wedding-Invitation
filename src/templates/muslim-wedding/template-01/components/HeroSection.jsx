import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";

export default function HeroSection({ brideName, groomName, weddingDateLabel, onOpenInvite }) {
  return (
    <section className="hero" id="home">
      <ScrollReveal as="div" className="hero-frame">
        <div className="ornament ornament-top">✦</div>
        <p className="eyebrow">IN THE NAME OF ALLAH, THE MOST MERCIFUL</p>
        <p className="arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <div className="hero-rule">
          <span />
          ❈
          <span />
        </div>
        <p className="invite-line">Together with our families,</p>
        <p className="invite-line">we joyfully invite you to celebrate the Nikah Ceremony of</p>
        <h1>
          <span>{brideName}</span>
          <i>&</i>
          <span>{groomName}</span>
        </h1>
        <p className="hero-date">{weddingDateLabel}</p>
        <button type="button" className="open-invite" onClick={onOpenInvite}>
          Open invitation <span>↓</span>
        </button>
        <div className="ornament ornament-bottom">✦</div>
      </ScrollReveal>
      <p className="scroll-hint">SCROLL TO EXPLORE</p>
    </section>
  );
}