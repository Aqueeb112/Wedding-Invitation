import SimpleInviteView from "@shared/demo/simple-invite/SimpleInviteView.jsx";
import config from "./config.js";
import meta from "./meta.js";
import GuloorWedding from "../../../shared/demo/hw-t02/GuloorWedding.jsx";
import demoConfig from "./config.js";
import demoMeta from "./meta.js";
import { useInvitationOrDemo } from "@core/invitations/InvitationContext.jsx";

export default function HinduWeddingTemplate02() {
    const {features} =
    useInvitationOrDemo(demoConfig, demoMeta);


  const mergedFeatures = {
    gallerySection: true,
    curtainIntro: true,
    ...features,
  };

  return <GuloorWedding themeClass="hindu-t01" config={config} meta={meta} features={mergedFeatures} />;
}