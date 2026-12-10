
import { gsap } from "./gsapConfig";

export function aboutAnimation(section) {
  if (!section) return () => {};

  const description = section.querySelector(".about-description");
  const cards = section.querySelectorAll(".about-details > div");

  const ctx = gsap.context(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        once: true,
      },
      defaults: {
        ease: "power3.out",
      },
    });

    timeline.fromTo(
      description,
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 }
    );

    timeline.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
      },
      "-=0.4"
    );
  }, section);

  return () => ctx.revert();
}
