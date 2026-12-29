import { useEffect, useState } from "react";

/** The id of the section currently crossing the middle of the screen. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
