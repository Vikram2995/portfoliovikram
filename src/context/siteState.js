import { createContext } from "react";

/** { profile, settings, error, reload }. profile and settings are null until the API answers. */
export const SiteContext = createContext({ profile: null, settings: null, error: null, reload: () => {} });
