
import { useLayoutEffect, useRef } from "react";
import { aboutAnimation } from "../animations/aboutAnimation";
import "./About.css";

function About() {
  const aboutRef = useRef(null);

  useLayoutEffect(() => {
    return aboutAnimation(aboutRef.current);
  }, []);

  return (
    <section className="about" id="about" ref={aboutRef}>
      <h2>
        About <span>Me.</span>
      </h2>

      <p className="about-description">
        I'm Mohammed Ashif, an Artificial Intelligence and
        Data Science student passionate about software
        development and cloud computing.

        I enjoy learning new technologies, solving problems
        and building practical projects that create useful
        digital experiences.
      </p>

      <div className="about-details">
  <div>
    <h3>Education</h3>
    <p>B.Tech in Artificial Intelligence & Data Science</p>
    <span>Excel Engineering College · 2023–2027</span>
  </div>

  <div>
    <h3>Technical Focus</h3>
    <p>Software Development</p>
    <span>Cloud Computing · Artificial Intelligence</span>
  </div>

  <div>
    <h3>My Approach</h3>
    <p>Learn. Build. Improve.</p>
    <span>Solving problems through practical projects.</span>
  </div>
</div>
    </section>
  );
}

export default About;
