
import { useState, useLayoutEffect, useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { projectsAnimation } from "../animations/projectsAnimation";
import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "Real-Time Speech Translator",
    description:
      "A Python project focused on converting spoken language into translated text in real time.",
    tech: "Python · Speech Processing · Translation",
    status: "Personal Project",
  },
  {
    number: "02",
    name: "Volt-Share",
    description:
       "An EV charging-sharing platform designed to connect electric vehicle owners with available charging stations, making EV charging more accessible and convenient.",
    tech:  "TypeScript, React, CSS",
    status: "Working On It",
  },
  {
    number: "03",
    name: "Project Three",
    description:
      "Showcase another project, including the problem it solves.",
    tech: "Add your technologies",
    status: "Coming Soon",
  },
];

function Projects() {
  const [activeIndex, setActiveIndex] = useState(1);
  const projectsRef = useRef(null);

  useLayoutEffect(() => {
    return projectsAnimation(projectsRef.current);
  }, []);

  const moveSlide = (direction) => {
    setActiveIndex((current) =>
      (current + direction + projects.length) % projects.length
    );
  };

  const getPosition = (index) => {
    const position =
      (index - activeIndex + projects.length) % projects.length;

    if (position === 0) return "left";
    if (position === 1) return "center";
    return "right";
  };

  return (
    <section className="projects" id="projects" ref={projectsRef}>
      <h2>
        Projects I've <span>built.</span>
      </h2>

      <div className="projects-carousel">
        <div className="projects-track">
          {projects.map((project, index) => {
            const position = getPosition(index);

            return (
              <article
                className={`project-carousel-card ${position}`}
                key={project.number}
                aria-current={position === "center" ? "true" : undefined}
              >
                <div className="project-card-top">
                  <span>{project.number}</span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-card-content">
                  <h3>{project.name}</h3>

                  <p>{project.description}</p>
                </div>

                <div className="project-card-bottom">
                  <span>{project.tech}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-controls">
          <button
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous project"
          >
            <FiArrowLeft />
          </button>

          <div className="project-pagination">
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.number}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show project ${project.number}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next project"
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;
