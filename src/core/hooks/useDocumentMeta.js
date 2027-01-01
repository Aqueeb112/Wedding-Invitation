import { useEffect } from "react";

export function useDocumentMeta({ title, description, themeColor }) {
  useEffect(() => {
    if (title) document.title = title;

    if (description) {
      let el = document.querySelector('meta[name="description"]');
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", "description");
        document.head.appendChild(el);
      }
      el.setAttribute("content", description);
    }

    if (themeColor) {
      let el = document.querySelector('meta[name="theme-color"]');
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", "theme-color");
        document.head.appendChild(el);
      }
      el.setAttribute("content", themeColor);
    }
  }, [title, description, themeColor]);
}