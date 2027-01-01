import { Link } from "react-router-dom";
import PlatformLayout from "@core/layouts/PlatformLayout.jsx";
import { CATEGORIES } from "@core/registry/categories.js";
import { getTemplatesForCategory } from "@core/registry/templates.js";

function templateCount(categoryId) {
  return getTemplatesForCategory(categoryId).length;
}

export default function HomePage() {
  return (
    <PlatformLayout>
      <section className="platform-hero">
        <p className="platform-eyebrow">Digital invitations</p>
        <h1 className="platform-title">Find the perfect design for your celebration</h1>
        <p className="platform-lead">
          Browse by occasion, explore ready-made templates, and open a live preview on your phone or
          tablet.
        </p>
      </section>

      <section className="platform-section" aria-label="Invitation categories">
        <h2 className="platform-section-title">Categories</h2>
        <ul className="platform-card-grid">
          {CATEGORIES.map((category) => {
            const count = templateCount(category.id);
            const comingSoon = count === 0;

            return (
              <li key={category.id}>
                <Link
                  to={`/${category.id}`}
                  className={`platform-card platform-card--link${comingSoon ? " platform-card--muted" : ""}`}
                >
                  <CategoryCardBody category={category} count={count} comingSoon={comingSoon} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </PlatformLayout>
  );
}

function CategoryCardBody({ category, count, comingSoon = false }) {
  return (
    <>
      <div className="platform-card-top">
        <h3 className="platform-card-title">{category.title}</h3>
        <p className="platform-card-sub">{category.subtitle}</p>
      </div>
      <p className="platform-card-desc">{category.description}</p>
      <p className="platform-card-meta">
        {comingSoon ? (
          <span className="platform-badge platform-badge--muted">Coming soon</span>
        ) : (
          <span className="platform-badge">
            {count} design{count === 1 ? "" : "s"}
          </span>
        )}
      </p>
    </>
  );
}