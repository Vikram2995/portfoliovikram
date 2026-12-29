import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api/client";

/** Loads a GET endpoint. Previous data stays available while a reload or page change is in flight. */
export function useApi(path) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({ key: "", data: null, meta: null, error: null });
  const key = `${path}#${version}`;

  useEffect(() => {
    const controller = new AbortController();
    apiRequest(path, { signal: controller.signal })
      .then(({ data, meta }) => {
        if (!controller.signal.aborted) setState({ key, data, meta, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState((current) => ({ ...current, key, error }));
      });
    return () => controller.abort();
  }, [path, key]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);
  return { data: state.data, meta: state.meta, error: state.error, loading: state.key !== key, reload };
}
