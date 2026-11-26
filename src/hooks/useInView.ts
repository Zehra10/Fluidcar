"use client";

import { useEffect, useState, type RefObject } from "react";

/** True while the referenced element intersects the viewport (with a margin). */
export const useInView = (ref: RefObject<Element | null>, rootMargin = "100px") => {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
};
