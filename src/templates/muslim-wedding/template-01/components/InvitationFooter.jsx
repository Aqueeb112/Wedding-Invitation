import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";

export default function InvitationFooter({ brideName, groomName }) {
  return (
    <ScrollReveal as="footer">
      <div className="footer-star">✦</div>
      <p className="arabic">الحمد لله</p>
      <p>
        With love, the families of {brideName} & {groomName}
      </p>
      <small>May Allah bless this union with love, mercy and barakah.</small>
    </ScrollReveal>
  );
}