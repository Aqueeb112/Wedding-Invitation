import { Suspense, lazy, useMemo } from "react";

export default function TemplateLoader({ load }) {
  const Template = useMemo(() => lazy(load), [load]);

  return (
    <Suspense
      fallback={
        <div className="template-loading" aria-live="polite">
          Loading invitation…
        </div>
      }
    >
      <Template />
    </Suspense>
  );
}