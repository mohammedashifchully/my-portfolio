
import { useLayoutEffect, useRef } from "react";
import {
  FaCode,
  FaServer,
  FaBrain,
  FaTools,
  FaJava,
  FaDatabase,
  FaAws,
  FaBrain as FaML,
  FaChartLine,
} from "react-icons/fa";

import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiPython,
  SiFlask,
  SiTensorflow,
  SiPandas,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { skillsAnimation } from "../animations/skillsAnimation";
import "./Skills.css";

// Edit your skills here.
// Each skill has a name, icon and brand colour.
const skillCategories = [
  {
    title: "Frontend",
    icon: FaCode,
    skills: [
      { name: "React", icon: SiReact, brand: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, brand: "#F7DF1E" },
      { name: "HTML5", icon: SiHtml5, brand: "#E34F26" },
      { name: "CSS3", icon: SiCss, brand: "#1572B6" },
    ],
  },
  {
    title: "Backend & Database",
    icon: FaServer,
    skills: [
      { name: "Python", icon: SiPython, brand: "#3776AB" },
      { name: "Flask", icon: SiFlask, brand: "#FFFFFF" },
      { name: "Java", icon: FaJava, brand: "#ED8B00" },
      { name: "SQL", icon: FaDatabase, brand: "#D6B46A" },
    ],
  },
  {
    title: "AI & Data",
    icon: FaBrain,
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, brand: "#FF6F00" },
      { name: "Pandas", icon: SiPandas, brand: "#E70488" },
      { name: "Machine Learning", icon: FaML, brand: "#D6B46A" },
      { name: "Data Analysis", icon: FaChartLine, brand: "#4CAF50" },
    ],
  },
  {
    title: "Tools & Cloud",
    icon: FaTools,
    skills: [
      { name: "Git", icon: SiGit, brand: "#F05032" },
      { name: "GitHub", icon: SiGithub, brand: "#FFFFFF" },
      { name: "AWS", icon: FaAws, brand: "#FF9900" },
    ],
  },
];

function Skills() {
  const skillsRef = useRef(null);

  useLayoutEffect(() => {
    return skillsAnimation(skillsRef.current);
  }, []);

  return (
    <section
      className="skills"
      id="skills"
      ref={skillsRef}
      aria-labelledby="skills-heading"
    >
     

      <h2 id="skills-heading">
        Technologies I <span>work with.</span>
      </h2>

      <div className="skills-scroll">
        <div className="skills-grid">
          {skillCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <div className="skill-category" key={category.title}>
                <div className="category-heading">
                  <CategoryIcon className="category-icon" />
                  <h3>{category.title}</h3>
                </div>

                <div className="category-underline" />

                <div className="skill-list">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        className="skill-item"
                        key={skill.name}
                        style={{ "--brand-color": skill.brand }}
                      >
                        <SkillIcon className="skill-icon" aria-hidden="true" />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="skills-swipe-hint">
        Swipe to see more <span>→</span>
      </p>
    </section>
  );
}

export default Skills;
