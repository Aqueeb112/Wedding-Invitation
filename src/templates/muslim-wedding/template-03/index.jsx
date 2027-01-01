import { useInvitationOrDemo } from "@core/invitations/InvitationContext.jsx";
import GoldenNikah from "@shared/demo/mw-t03/GoldenNikha.jsx";
import demoConfig from "./config.js";
import demoMeta from "./meta.js";

export default function MuslimWeddingTemplate03() {
  const { config, meta, assets, curtain, features, shellBackground, frameBackground } =
    useInvitationOrDemo(demoConfig, demoMeta);

  const mergedConfig = {
    ...config,
    shellBackground: shellBackground ?? config.shellBackground,
    frameBackground: frameBackground ?? config.frameBackground,
  };

  const mergedFeatures = {
    gallerySection: true,
    curtainIntro: true,
    ...features,
  };

  return (
    <GoldenNikah
      themeClass="mw-t03"
      config={mergedConfig}
      meta={meta}
      musicSrc={assets?.music}
      musicVolume={assets?.musicVolume ?? 0.75}
      curtain={curtain}
      features={mergedFeatures}
    />
  );
}