import { useInvitationOrDemo } from "@core/invitations/InvitationContext.jsx";
import { resolveCurtain } from "@core/invitations/resolveCurtain.js";
import { useInvitationShellColors } from "@core/hooks/useInvitationShellColors.js";
import SimpleInviteView from "@shared/demo/simple-invite/SimpleInviteView.jsx";
import CurtainRenderer from "@shared/curtain/CurtainRenderer.jsx";
import { useCurtainIntro } from "@shared/curtain/useCurtainIntro.js";
import { useInvitationMusic } from "@shared/hooks/useInvitationMusic.js";
import demoMusic from "@templates/muslim-wedding/template-01/assets/music.mp3";
import demoConfig from "./config.js";
import demoMeta from "./meta.js";
import "@shared/curtain/curtain-shared.scss";

export default function MuslimWeddingTemplate02() {
  const {
    config,
    meta,
    assets,
    curtain: curtainOverride,
    features,
    shellBackground,
    frameBackground,
  } = useInvitationOrDemo(demoConfig, demoMeta);

  useInvitationShellColors(shellBackground ?? config.shellBackground, frameBackground ?? config.frameBackground);

  const musicSrc = assets?.music ?? demoMusic;
  const musicVolume = assets?.musicVolume ?? 0.75;
  const { playing, toggle, error: musicError, start: musicStart } = useInvitationMusic({
    src: musicSrc,
    volume: musicVolume,
    loop: true,
  });

  const curtain = resolveCurtain({
    instanceCurtain: curtainOverride,
    demoCurtain: config.curtain,
    featureEnabled: features?.curtainIntro !== false,
  });

  const { visible, hiding, dismiss, introActive } = useCurtainIntro({
    enabled: curtain.enabled,
    autoDismissMs: curtain.autoDismissMs ?? 0,
  });

  return (
    <div className={`mw-t02-shell${introActive ? " intro-active" : ""}`}>
      <CurtainRenderer
        curtain={curtain}
        state={{ visible, hiding }}
        onOpen={dismiss}
        // onBegin={() => musicStart()}
      />
      <SimpleInviteView
        themeClass="mw-t02"
        config={config}
        meta={meta}
        musicControl={{ playing, toggle, musicError }}
        hideUntilIntroOpen={introActive}
      />
    </div>
  );
}