import { useContext } from "react";
import { SiteContext } from "../context/siteState";

/** Site-wide profile and settings, managed in the CMS. */
export const useSite = () => useContext(SiteContext);
