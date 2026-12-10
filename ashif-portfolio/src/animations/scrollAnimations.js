
import { gsap } from "./gsapConfig";

export function initializeScrollAnimations(root) {
  if (!root) return;

  const ctx = gsap.context(() => {

    // HERO ANIMATION ONLY

    const heroTimeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    heroTimeline
      .fromTo(
        ".hero-intro",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(
        ".hero-letter",
        { y: "110%", opacity: 0, rotateX: -45 },
        {
          y: "0%",
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.055,
        },
        "-=0.2"
      )
      .to(".hero-dots span", {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.2,
      })
      .add(() => {
        gsap.set(".hero-dots span", {
          clearProps: "transform",
        });

        root.querySelectorAll(".hero-dots span").forEach((dot) => {
          dot.classList.add("bouncing");
        });
      })
      .fromTo(
        ".hero-title",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(
        ".hero-description",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(
        ".hero-buttons",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      );

  }, root);

  return () => {
    ctx.revert();

    root.querySelectorAll(".hero-dots span").forEach((dot) => {
      dot.classList.remove("bouncing");
    });
  };
}
