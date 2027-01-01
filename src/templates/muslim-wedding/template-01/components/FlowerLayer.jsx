import { useEffect, useRef } from "react";

const FLOWER_GLYPHS = ["✿", "❀", "❁", "✾", "🌸"];

function spawnFlower(layer) {
  const el = document.createElement("span");
  const fromLeft = Math.random() < 0.5;
  el.className = `petal ${fromLeft ? "petal-left" : "petal-right"}`;
  el.textContent = FLOWER_GLYPHS[Math.floor(Math.random() * FLOWER_GLYPHS.length)];
  el.style.setProperty("--drift", `${8 + Math.random() * 22}vw`);
  el.style.setProperty("--spin", `${(Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360)}deg`);
  el.style.setProperty("--dur", `${9 + Math.random() * 8}s`);
  el.style.top = `${Math.random() * 100}%`;
  el.style.fontSize = `${14 + Math.random() * 18}px`;
  el.style.opacity = String(0.35 + Math.random() * 0.45);
  layer.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

export default function FlowerLayer() {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;

    const initial = [];
    for (let i = 0; i < 12; i++) {
      initial.push(setTimeout(() => spawnFlower(layer), i * 280));
    }
    const interval = setInterval(() => spawnFlower(layer), 1100);

    return () => {
      initial.forEach(clearTimeout);
      clearInterval(interval);
      layer.replaceChildren();
    };
  }, []);

  return <div ref={ref} className="flower-layer" aria-hidden="true" />;
}