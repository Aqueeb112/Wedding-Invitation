import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import floralDivider from "../../../hindu-wedding/template-02/assets/floder.webp";
import Haldi from "../../../hindu-wedding/template-02/assets/haldi.webp";
export default function CoupleSection({ brideName, groomName, brideFamily, groomFamily, brideUncle }) {
  return (

    <>
 <section className="celebration section">

      <div className="celebration-image">
        <img src={Haldi} alt="" />
      </div>

  {/* First Person */}
  <div className="couple-grid">
    <ScrollReveal as="article" className="person-card">
      <h3>Haldi</h3>
      <p className="family-line">
        {brideFamily}
      </p>

      {brideUncle && (
        <p className="family-line family-uncle">
          {brideUncle}
        </p>
      )}
    </ScrollReveal>


  </div>

  {/* Floral Divider */}
  <div className="floral-divider">
    <img src={floralDivider} alt="" />
  </div>

  {/* Wedding Details */}
  <div className="wedding-details">
    <h4 className="wedding-date">
      Wednesday, 20 January 2027
    </h4>
    <p className="wedding-label">
      SHUBH VIVAH
    </p>
    <p className="wedding-venue">
      Pushpalata Garden, Cuttack
    </p>

  </div>

</section>

 <section className="celebration section">

      <div className="celebration-image">
        <img src={Haldi} alt="" />
      </div>

  {/* First Person */}
  <div className="couple-grid">
    <ScrollReveal as="article" className="person-card">
      <h3>Haldi</h3>
      <p className="family-line">
        {brideFamily}
      </p>

      {brideUncle && (
        <p className="family-line family-uncle">
          {brideUncle}
        </p>
      )}
    </ScrollReveal>


  </div>

  {/* Floral Divider */}
  <div className="floral-divider">
    <img src={floralDivider} alt="" />
  </div>

  {/* Wedding Details */}
  <div className="wedding-details">
    <h4 className="wedding-date">
      Wednesday, 20 January 2027
    </h4>
    <p className="wedding-label">
      SHUBH VIVAH
    </p>
    <p className="wedding-venue">
      Pushpalata Garden, Cuttack
    </p>

  </div>

</section>

 <section className="celebration section">

      <div className="celebration-image">
        <img src={Haldi} alt="" />
      </div>

  {/* First Person */}
  <div className="couple-grid">
    <ScrollReveal as="article" className="person-card">
      <h3>Haldi</h3>
      <p className="family-line">
        {brideFamily}
      </p>

      {brideUncle && (
        <p className="family-line family-uncle">
          {brideUncle}
        </p>
      )}
    </ScrollReveal>


  </div>

  {/* Floral Divider */}
  <div className="floral-divider">
    <img src={floralDivider} alt="" />
  </div>

  {/* Wedding Details */}
  <div className="wedding-details">
    <h4 className="wedding-date">
      Wednesday, 20 January 2027
    </h4>
    <p className="wedding-label">
      SHUBH VIVAH
    </p>
    <p className="wedding-venue">
      Pushpalata Garden, Cuttack
    </p>

  </div>

</section>

</>

  );
}