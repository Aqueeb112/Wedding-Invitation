import { useEffect } from "react";

export function useScrollParallax(oneRef, twoRef) {
  useEffect(() => {
    const one = oneRef.current;
    const two = twoRef.current;
    if (!one || !two) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        one.style.transform = `translateY(${y * 0.08}px)`;
        two.style.transform = `translateY(${y * -0.06}px)`;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [oneRef, twoRef]);
}