import { Link, useLocation } from "react-router-dom";

export default function PlatformLayout({ children, backTo, backLabel = "Back" }) {
  const location = useLocation();
  const showBack = backTo && location.pathname !== "/";

  return (
    <div className="platform">
      <header className="platform-header">
        <div className="platform-header-inner">
          {showBack ? (
            <Link to={backTo} className="platform-back">
              ← {backLabel}
            </Link>
          ) : (
            <span className="platform-back platform-back--placeholder" aria-hidden="true" />
          )}
          <Link to="/" className="platform-logo">
            Invitation Studio
          </Link>
          <span className="platform-header-spacer" aria-hidden="true" />
        </div>
      </header>
      <main className="platform-main">{children}</main>
      <footer className="platform-footer">
        <p>Choose a category, pick a design, personalise your event.</p>
      </footer>
    </div>
  );
}