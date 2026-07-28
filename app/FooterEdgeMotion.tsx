"use client";

import { useEffect } from "react";

export default function FooterEdgeMotion() {
  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
        document.body.dataset.footerFull = distance < 36 ? "true" : "false";
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      delete document.body.dataset.footerFull;
    };
  }, []);

  return null;
}
