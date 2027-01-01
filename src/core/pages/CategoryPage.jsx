import { Link, Navigate, useParams } from "react-router-dom";
import PlatformLayout from "@core/layouts/PlatformLayout.jsx";
import { getCategoryById } from "@core/registry/categories.js";
import { getTemplatesForCategory } from "@core/registry/templates.js";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = getCategoryById(categoryId);

  if (!category) {
    return <Navigate to="/" replace />;
  }

  const templates = getTemplatesForCategory(categoryId);

  return (
    <PlatformLayout backTo="/" backLabel="Categories">
      <section className="platform-hero platform-hero--compact">
        <p className="platform-eyebrow">Templates</p>
        <h1 className="platform-title">{category.title}</h1>
        <p className="platform-lead">{category.description}</p>
      </section>

      <section className="platform-section" aria-label={`${category.title} designs`}>
        {templates.length === 0 ? (
          <div className="platform-empty">
            <p className="platform-empty-title">Designs on the way</p>
            <p className="platform-empty-text">
              We are preparing beautiful {category.title.toLowerCase()} templates. Check back soon or
              explore another category.
            </p>
            <Link to="/" className="platform-button">
              Browse categories
            </Link>
          </div>
        ) : (
          <>
            <h2 className="platform-section-title">Choose a design</h2>
            <ul className="platform-template-grid">
              {templates.map((template) => (
                <li key={template.templateId}>
                  <Link to={template.path} className="platform-template-card">
                    <div className="platform-template-preview">
                      <img src={template.previewImage} alt="" loading="lazy" decoding="async" />
                      <span className="platform-template-overlay">Preview invitation</span>
                    </div>
                    <div className="platform-template-body">
                      <h3>{template.label}</h3>
                      <p className="platform-template-tag">{template.tagline}</p>
                      <p className="platform-template-desc">{template.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </PlatformLayout>
  );
}