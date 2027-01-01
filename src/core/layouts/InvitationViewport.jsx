import "../styles/invitation-viewport.scss";

/**
 * Centers invitation content at max 678px; outer shell shows shell background (see screenshot).
 */
export default function InvitationViewport({ shellBg, frameBg, children, className = "" }) {
  const shellStyle = shellBg ? { "--invitation-shell-bg": shellBg } : undefined;
  const frameStyle = frameBg ? { "--invitation-frame-bg": frameBg } : undefined;

  return (
    <div className={`invitation-shell ${className}`.trim()} style={shellStyle}>
      <div className="invitation-frame" style={frameStyle}>
        {children}
      </div>
    </div>
  );
}