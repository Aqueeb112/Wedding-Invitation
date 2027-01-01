import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import floralDivider from "../../../hindu-wedding/template-02/assets/floder.webp";


export default function CoupleSection({ brideName, groomName, brideFamily, groomFamily, brideUncle }) {
  return (
 <section className="celebration section">

  {/* Ganesh Vandana */}
  <div className="invitation-header">
    <p className="ganesh-mantra">॥ श्री गणेशाय नमः ॥</p>

    <p className="sanskrit-verse">
      वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
      <br />
      निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
    </p>
  </div>

  {/* Invitation Message */}
  <div className="invitation-message">
    <p>
      With the blessings of the Almighty and our elders,
      the Nayak family cordially invites you and your
      family to grace the auspicious occasion of the
      wedding of
    </p>
  </div>

  {/* Floral Divider */}
  <div className="floral-divider">
    <img src={floralDivider} alt="" />
  </div>

  {/* First Person */}
  <div className="couple-grid">

    <ScrollReveal as="article" className="person-card">
      <h3>{brideName}</h3>

      <p className="family-line">
        {brideFamily}
      </p>

      {brideUncle && (
        <p className="family-line family-uncle">
          {brideUncle}
        </p>
      )}
    </ScrollReveal>

    {/* Ampersand */}
    <div className="ampersand">&</div>

    {/* Second Person */}
    <ScrollReveal as="article" className="person-card">
      <h3>{groomName}</h3>

      <p className="family-line">
        {groomFamily}
      </p>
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

    <p className="wedding-closing">
      Your gracious presence and blessings will make
      our celebration truly special.
    </p>

  </div>

</section>
  );
}