import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import footerImg from "../assets/bg4.webp";
import footerleftImg from "../assets/bg5.webp";

export default function InvitationFooter({ brideName, groomName }) {
  return (
    <ScrollReveal as="footer">
      <div className="footer-star">✦</div>
      <p className="arabic">الحمد لله</p>
      <span>
        With love
      </span>
      <p>
        We can't wait to celebrate with you.
        <br />
        Your presence will make our day truly special.
      </p>

      <span>
        {brideName} & {groomName}
      </span>


      <span>
        Creafted By Aqueeb Studio
      </span>

      <p>May Allah bless this union with love, mercy and barakah.</p>
      
        <img className="right-corner" src={footerImg} alt="Footer Image" />
        <img className="left-corner" src={footerleftImg} alt="Footer Image" />
    </ScrollReveal>
  );
}