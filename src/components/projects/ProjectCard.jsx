import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiGithub,
  FiExternalLink,
} from "react-icons/fi";

function ProjectCard({ project, index }) {
  const reducedMotion = useReducedMotion();
  const [failedScreenshot, setFailedScreenshot] = useState(null);
  return (
    <motion.article
      className="project-card"
      initial={reducedMotion ? false : { opacity: 0.6, scale: 0.97 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.38, delay: (index % 3) * 0.08 }}
      viewport={{ once: true, amount: 0.15 }}
    >

      {project.screenshot && project.screenshot !== failedScreenshot && (
        <img
          className="project-screenshot"
          src={project.screenshot}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setFailedScreenshot(project.screenshot)}
        />
      )}

      {project.featured && (
        <span className="featured-badge">
          Featured
        </span>
      )}

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="technology-list">

        {project.technologies.map((technology) => (
          <span key={technology}>
            {technology}
          </span>
        ))}

      </div>

      {(project.github || project.demo) && (
        <div className="project-actions">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-code-btn"
            >
              <FiGithub />
              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="project-demo-btn"
            >
              <FiExternalLink />
              Live Demo
            </a>
          )}

        </div>
      )}

    </motion.article>
  );
}

export default ProjectCard;