import { useEffect } from "react";
import { useApi } from "../hooks/useApi";
import { SiteContext } from "./siteState";

export function SiteProvider({ children }) {
  const { data: profile, error, reload } = useApi("/profile");
  const { data: settings } = useApi("/settings");

  useEffect(() => {
    if (!settings) return;
    document.title = settings.siteTitle;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.append(meta);
    }
    meta.content = settings.metaDescription;
  }, [settings]);

  return <SiteContext.Provider value={{ profile, settings, error, reload }}>{children}</SiteContext.Provider>;
}
