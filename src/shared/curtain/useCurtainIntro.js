import { useCallback, useEffect, useRef, useState } from "react";

export function useCurtainIntro({ enabled = true, autoDismissMs = 0, onDismiss }) {
  const [visible, setVisible] = useState(enabled);
  const [hiding, setHiding] = useState(false);
  const timerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (!enabled || hiding || !visible) return;
    clearTimeout(timerRef.current);
    setHiding(true);
    onDismiss?.();
    setTimeout(() => setVisible(false), 1000);
  }, [enabled, hiding, visible, onDismiss]);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setHiding(false);
    } else {
      setVisible(true);
      setHiding(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !visible || !autoDismissMs) return;
    timerRef.current = setTimeout(dismiss, autoDismissMs);
    return () => clearTimeout(timerRef.current);
  }, [enabled, visible, autoDismissMs, dismiss]);

  const introActive = enabled && visible && !hiding;

  return { visible, hiding, dismiss, introActive };
}