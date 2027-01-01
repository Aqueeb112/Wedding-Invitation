import { Link, Navigate, useParams } from "react-router-dom";
import InvitationViewport from "@core/layouts/InvitationViewport.jsx";
import TemplateLoader from "./TemplateLoader.jsx";
import { TEMPLATES } from "@core/registry/templates.js";

export default function TemplateRoute() {
  const { categoryId, templateId } = useParams();
  const template = TEMPLATES[categoryId]?.[templateId];

  if (!template) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="template-route">
      <Link className="template-exit-link" to={`/${categoryId}`}>
        ← Designs
      </Link>
      <InvitationViewport>
        <TemplateLoader load={template.load} />
      </InvitationViewport>
    </div>
  );
}
