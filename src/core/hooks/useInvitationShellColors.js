import { useEffect } from "react";

/** Applies per-template / per-customer colors to the outer invitation viewport. */
export function useInvitationShellColors(shellBackground, frameBackground) {
  useEffect(() => {
    const shell = document.querySelector(".invitation-shell");
    const frame = document.querySelector(".invitation-frame");

    const prevShell = shell?.style.getPropertyValue("--invitation-shell-bg");
    const prevFrame = frame?.style.getPropertyValue("--invitation-frame-bg");

    if (shell && shellBackground) {
      shell.style.setProperty("--invitation-shell-bg", shellBackground);
    }
    if (frame && frameBackground) {
      frame.style.setProperty("--invitation-frame-bg", frameBackground);
    }

    return () => {
      if (shell) {
        if (prevShell) shell.style.setProperty("--invitation-shell-bg", prevShell);
        else shell.style.removeProperty("--invitation-shell-bg");
      }
      if (frame) {
        if (prevFrame) frame.style.setProperty("--invitation-frame-bg", prevFrame);
        else frame.style.removeProperty("--invitation-frame-bg");
      }
    };
  }, [shellBackground, frameBackground]);
}