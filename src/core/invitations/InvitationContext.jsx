import { createContext, useContext } from "react";

const InvitationContext = createContext(null);

export function InvitationProvider({ value, children }) {
  return <InvitationContext.Provider value={value}>{children}</InvitationContext.Provider>;
}

export function useInvitation() {
  return useContext(InvitationContext);
}

export function useInvitationOrDemo(demoConfig, demoMeta) {
  const invitation = useInvitation();
  const config = invitation?.config ?? demoConfig;
  return {
    config,
    meta: invitation?.meta ?? demoMeta,
    features: invitation?.features ?? null,
    assets: invitation?.assets ?? null,
    curtain: invitation?.curtain ?? config?.curtain ?? demoConfig?.curtain ?? null,
    shellBackground: invitation?.shellBackground ?? config?.shellBackground ?? demoConfig?.shellBackground,
    frameBackground: invitation?.frameBackground ?? config?.frameBackground ?? demoConfig?.frameBackground,
    isLiveInvitation: Boolean(invitation),
  };
}