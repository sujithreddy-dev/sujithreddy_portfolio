import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowDown,
} from "react-icons/fi";

import {
  SiLeetcode,
  SiHackerrank,
} from "react-icons/si";

import { motion, useReducedMotion } from "framer-motion";
import usePortfolio from "../../hooks/usePortfolio";
import { initialPortfolioData } from "../../data/initialData";

const socialLinks = [
  ["github", "GitHub", FiGithub],
  ["linkedin", "LinkedIn", FiLinkedin],
  ["leetcode", "LeetCode", SiLeetcode],
  ["hackerrank", "HackerRank", SiHackerrank],
];

function Hero() {
  const { portfolioData } = usePortfolio();
  const profile = portfolioData.profile;
  const reducedMotion = useReducedMotion();
  const [firstName, ...lastNames] = (profile.name || "Pathuri Sujith Reddy").trim().split(/\s+/);
  const resumeUrl = profile.resume || `${import.meta.env.BASE_URL}resume/sujith-reddy-resume.pdf`;
  const [failedPortrait, setFailedPortrait] = useState(null);
  const defaultPortrait = initialPortfolioData.profile.profileImage;
  const portraitUrl = profile.profileImage && profile.profileImage !== failedPortrait
    ? profile.profileImage
    : defaultPortrait;

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <section className="hero section" id="home">
      <div className="hero-stage">
        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.62 }}
        >
          {profile.openToInternships === true && (
            <p className="hero-availability">Open to internships</p>
          )}
          <h1 className="hero-name">{firstName}<span>{lastNames.join(" ")}</span></h1>
          <h2 className="hero-role">{profile.role || "Web Developer"}</h2>
          <p className="hero-description">{profile.description}</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" type="button" onClick={() => scrollToSection("projects")}>
              View Projects
            </button>
            <a className="btn btn-secondary" href={resumeUrl} download target="_blank" rel="noopener noreferrer">
              <FiArrowDown aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="hero-socials">
            {socialLinks.map(([field, label, Icon]) => profile[field] && (
              <a key={field} href={profile[field]} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                <FiMail aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>
        <motion.div
          className="hero-portrait"
          initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: reducedMotion ? 0 : 0.46 }}
        >
          <img
            key={portraitUrl}
            src={portraitUrl}
            alt={profile.name || "Pathuri Sujith Reddy"}
            fetchPriority="high"
            onError={portraitUrl !== defaultPortrait ? () => setFailedPortrait(portraitUrl) : undefined}
          />
          <span className="portrait-light" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
