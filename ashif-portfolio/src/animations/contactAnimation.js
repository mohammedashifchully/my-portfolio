
import { gsap } from "./gsapConfig";

export function contactAnimation(root) {
  if (!root) return;

  const ctx = gsap.context(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top 75%",
        once: true,
      },
    });

    // Small label reveal
    timeline.from(".contact-label", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
    });

    // Cinematic word-by-word heading reveal
    timeline.from(
      ".contact-word",
      {
        yPercent: 110,
        opacity: 0,
        rotateX: -35,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
      },
      "-=0.3"
    );

    // Description reveal
    timeline.from(
      ".contact-description",
      {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.45"
    );

    // Decorative line
    timeline.from(
      ".freelance-status",
      {
        x: -25,
        opacity: 0,
        duration: 0.7,
      },
      "-=0.4"
    );

    // Contact links enter one by one
    timeline.from(
      ".contact-link",
      {
        x: 65,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.5"
    );

    // Footer reveal
    timeline.from(
      ".contact-footer",
      {
        y: 20,
        opacity: 0,
        duration: 0.7,
      },
      "-=0.25"
    );

    // Slow moving background glow
    gsap.to(".contact-glow", {
      x: 80,
      y: -45,
      scale: 1.2,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, root);

  return () => ctx.revert();
}
