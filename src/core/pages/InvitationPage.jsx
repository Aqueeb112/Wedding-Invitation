import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { InvitationProvider } from "@core/invitations/InvitationContext.jsx";
import { loadInvitationBySlug } from "@core/invitations/registry.js";
import { TEMPLATES } from "@core/registry/templates.js";
import InvitationViewport from "@core/layouts/InvitationViewport.jsx";
import TemplateLoader from "@core/router/TemplateLoader.jsx";
import PlatformLayout from "@core/layouts/PlatformLayout.jsx";

export default function InvitationPage() {
  const { slug } = useParams();
  const [instance, setInstance] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    loadInvitationBySlug(slug)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setStatus("missing");
          return;
        }
        setInstance(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (status === "loading") {
    return (
      <PlatformLayout>
        <p className="platform-lead">Opening invitation…</p>
      </PlatformLayout>
    );
  }

  if (status === "missing" || !instance) {
    return <Navigate to="/" replace />;
  }

  const { category, id } = instance.template;
  const templateEntry = TEMPLATES[category]?.[id];

  if (!templateEntry) {
    return (
      <PlatformLayout backTo="/" backLabel="Home">
        <p className="platform-lead">
          This invitation references an unknown template.{" "}
          <Link to="/">Return home</Link>
        </p>
      </PlatformLayout>
    );
  }

  return (
    <InvitationProvider value={instance}>
      <div className="live-invitation">
        <Link className="template-exit-link" to="/">
          ← Invitation Studio
        </Link>
        <InvitationViewport>
          <TemplateLoader load={templateEntry.load} />
        </InvitationViewport>
      </div>
    </InvitationProvider>
  );
}