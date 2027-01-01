export default function Countdown({ days, hours, minutes, seconds, note, className = "" }) {
  return (
    <div className={className}>
      <div className="countdown" aria-live="polite">
        <div>
          <strong>{days}</strong>
          <span>DAYS</span>
        </div>
        <div>
          <strong>{hours}</strong>
          <span>HOURS</span>
        </div>
        <div>
          <strong>{minutes}</strong>
          <span>MINUTES</span>
        </div>
        <div>
          <strong>{seconds}</strong>
          <span>SECONDS</span>
        </div>
      </div>
      {note ? <p className="countdown-note">{note}</p> : null}
    </div>
  );
}