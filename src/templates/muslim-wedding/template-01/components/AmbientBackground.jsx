import { useRef } from "react";
import { useScrollParallax } from "@shared/hooks/useScrollParallax.js";

export default function AmbientBackground() {
  const oneRef = useRef(null);
  const twoRef = useRef(null);
  useScrollParallax(oneRef, twoRef);

  return (
    <>
      <div ref={oneRef} className="ambient ambient-one" />
      <div ref={twoRef} className="ambient ambient-two" />
    </>
  );
}