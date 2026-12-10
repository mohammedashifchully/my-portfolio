
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Hero.css";
import heroVideo from "../assets/ashif-hero.mp4";

gsap.registerPlugin(ScrollTrigger);

const firstName = "MOHAMMED";
const lastName = "ASHIF";

function Hero() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);

 


useEffect(() => {
  const hero = heroRef.current;
  const video = videoRef.current;

  if (!hero || !video) return;

  let scrollTrigger;
  let cancelled = false;

  const setupAnimation = () => {
    if (cancelled || !Number.isFinite(video.duration)) return;

    video.pause();
    video.currentTime = 0;

    scrollTrigger = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: "+=1800",
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,

      onUpdate: (self) => {
        const targetTime = self.progress * video.duration;

        if (
          Number.isFinite(targetTime) &&
          Math.abs(video.currentTime - targetTime) > 0.02
        ) {
          video.currentTime = targetTime;
        }
      },
    });

    ScrollTrigger.refresh();
  };

  if (video.readyState >= 2) {
    setupAnimation();
  } else {
    video.addEventListener("loadeddata", setupAnimation, {
      once: true,
    });
  }

  return () => {
    cancelled = true;

    video.removeEventListener("loadeddata", setupAnimation);
    scrollTrigger?.kill();
  };
}, []);




  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-layout">
        <div className="hero-content">
          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-name" aria-label="Mohammed Ashif">
            <span className="hero-word">
              {Array.from(firstName).map((letter, index) => (
                <span className="hero-letter" key={`first-${index}`}>
                  {letter}
                </span>
              ))}
            </span>

            <span className="hero-word">
              {Array.from(lastName).map((letter, index) => (
                <span className="hero-letter" key={`last-${index}`}>
                  {letter}
                </span>
              ))}

              <span className="hero-dots" aria-hidden="true">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            </span>
          </h1>

          <h2 className="hero-title">
            Software Developer &amp; Cloud Enthusiast
          </h2>

          <p className="hero-description">
            I build modern digital experiences and explore
            the possibilities of technology, software and cloud computing.
          </p>

          <div className="hero-buttons">
            <a
  href="/cv.pdf"
  className="btn-primary"
  download="Mohammed_Ashif_CV.pdf"
>
  Download CV
</a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image-space" aria-hidden="true">
  <video
    ref={videoRef}
    className="hero-portrait-video"
    muted
    playsInline
    preload="auto"
  >
    <source src={heroVideo} type="video/mp4" />
  </video>
</div>
      </div>
    </section>
  );
}

export default Hero;
