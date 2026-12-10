
import { gsap } from "./gsapConfig";

export function experienceAnimation(root) {
  if (!root) return;

  const ctx = gsap.context(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top 78%",
        once: true,
      },
    });

    // Heading entrance
    timeline.from(".experience h2", {
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    // Internship rows reveal one by one
    timeline.from(
      ".experience-item",
      {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
      },
      "-=0.3"
    );

    // Company logos reveal
    timeline.from(
      ".experience-logo img",
      {
        scale: 0.85,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.5"
    );

    // Internship content reveals
    timeline.from(
      ".experience-content > *",
      {
        x: 25,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      },
      "-=0.7"
    );
  }, root);

  return () => ctx.revert();
}
