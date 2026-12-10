import internforteLogo from "../assets/internforte.png";
import belstackLogo from "../assets/belstack.png";
import qumiqLogo from "../assets/qumiq.png";

import { useLayoutEffect, useRef } from "react";
import { experienceAnimation } from "../animations/experienceAnimation";
import "./Experience.css";

const internships = [
  {
    number: "01",
    company: "Internforte",
    role: "Data Science Intern",
    duration: "1 Month",
    logo: internforteLogo,
    description: [
      "Learned Python programming fundamentals.",
      "Explored basic data science concepts and workflows.",
    ],
    technologies: "Python · Data Science",
  },
  {
    number: "02",
    company: "Belstack",
    role: "MERN Stack Development Intern",
    duration: "25 Days",
    logo: belstackLogo,
    description: [
      "Learned the fundamentals of MongoDB, Express.js, React.js and Node.js.",
      "Explored frontend and backend integration in full-stack applications.",
    ],
    technologies: "MongoDB · Express.js · React.js · Node.js",
  },
  {
    number: "03",
    company: "Qumiq",
    role: "Full Stack Development Intern",
    duration: "20 Days",
    logo: qumiqLogo,
    description: [
      "Learned fundamental frontend and backend development concepts.",
      "Explored how application components, databases and server-side functionality work together.",
    ],
    technologies: "Full Stack Development",
  },
];

function Experience() {
  const experienceRef = useRef(null);

  useLayoutEffect(() => {
    return experienceAnimation(experienceRef.current);
  }, []);

  return (
    <section
  className="experience"
  id="experience"
  ref={experienceRef}
>
      <h2>
        Learning through <span>experience.</span>
      </h2>

      <div className="experience-list">
        {internships.map((internship) => (
          <article className="experience-item" key={internship.number}>
            <div className="experience-logo">
              <img
  src={internship.logo}
  alt={`${internship.company} logo`}
  className={`company-logo ${internship.company.toLowerCase()}`}
/>
            </div>

            <div className="experience-content">
              <div className="experience-top">
                <span className="experience-number">
                  {internship.number}
                </span>
                <span className="experience-duration">
                  {internship.duration}
                </span>
              </div>

              <h3>{internship.role}</h3>
              <p className="experience-company">
                {internship.company}
              </p>

              <ul>
                {internship.description.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <p className="experience-tech">
                {internship.technologies}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
