import { useContext } from "react";
import { NotifyContext } from "../context/notifyState";

/** notify(message, "success" | "error") shows a toast inside the CMS. */
export const useNotify = () => useContext(NotifyContext);
