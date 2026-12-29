import { useEffect, useState } from "react";

const NO_IMAGE = 0.8;

const loadRatio = (url) =>
  new Promise((resolve) => {
    if (!url) return resolve(NO_IMAGE);
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth ? image.naturalHeight / image.naturalWidth : 1);
    image.onerror = () => resolve(NO_IMAGE);
    image.src = url;
  });

/** Height divided by width for each picture, or null until all are known, so the grid never reshuffles. */
export function useImageRatios(urls) {
  const key = urls ? JSON.stringify(urls) : "";
  const [state, setState] = useState({ key: "", ratios: null });

  useEffect(() => {
    if (!key) return undefined;
    let current = true;
    Promise.all(JSON.parse(key).map(loadRatio)).then((ratios) => current && setState({ key, ratios }));
    return () => { current = false; };
  }, [key]);

  return state.key === key ? state.ratios : null;
}
