import { useEffect, useState } from "react";

/** How many columns of at least "minWidth" rem fit in the element, up to "max". Follows its size, not the screen's. */
export function useColumns(ref, { minWidth, max }) {
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    if (!ref.current) return undefined;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setColumns(Math.min(max, Math.max(1, Math.floor(contentRect.width / (minWidth * rem)))));
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, minWidth, max]);

  return columns;
}
