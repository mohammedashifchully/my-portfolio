
import { gsap } from "./gsapConfig";

export function projectsAnimation(root) {
  if (!root) return;

  const ctx = gsap.context(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    gsap.from(".projects-carousel", {
      y: 35,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: root,
        start: "top 80%",
        once: true,
      },
    });
  }, root);

  return () => ctx.revert();
}
