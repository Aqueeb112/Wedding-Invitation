import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";

export default function EventsSection({ events }) {
  return (
    <ScrollReveal as="section" className="section events">
      <p className="eyebrow gold">THE CELEBRATION</p>
      <h2>Nikah Ceremony</h2>
      <div className="event-list">
        {events.map((event) => (
          <ScrollReveal as="article" key={event.number} className="event-card">
            <span className="event-number">{event.number}</span>
            <div>
              <p className="event-type">{event.type}</p>
              <p>{event.date}</p>
              <p>{event.time}</p>
              <p>{event.place}</p>
            </div>
            <span className="event-flower">❈</span>
          </ScrollReveal>
        ))}
      </div>
    </ScrollReveal>
  );
}