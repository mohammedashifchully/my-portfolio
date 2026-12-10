
import { gsap } from "./gsapConfig";

export function skillsAnimation(root) {
  if (!root) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const ctx = gsap.context(() => {
    if (reduceMotion) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top 80%",
        once: true,
      },
    });

    timeline.from(".skill-category", {
      x: -35,
      opacity: 0,
      duration: 0.75,
      stagger: 0.16,
      ease: "power3.out",
    });

    timeline.from(
      ".skill-item",
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
      },
      "-=0.3"
    );

    timeline.to(
      ".category-underline",
      {
        scaleX: 1,
        duration: 0.65,
        stagger: 0.15,
        ease: "power2.out",
      },
      "-=0.35"
    );

    gsap.to(".skill-icon, .category-icon", {
      y: -3,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      stagger: 0.12,
      ease: "sine.inOut",
    });
  }, root);

  return () => ctx.revert();
}
