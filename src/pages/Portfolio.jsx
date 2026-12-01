import CustomSection from "../components/common/CustomSection";
import Navbar from "../components/common/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/about/About";
import Education from "../components/education/Education";
import Skills from "../components/skills/Skills";
import Projects from "../components/projects/Projects";
import { motion, useReducedMotion } from "framer-motion";
import "../styles/portfolio.css";
import usePortfolio from "../hooks/usePortfolio";
import Certificates from "../components/certificates/Certificates";
import Contact from "../components/contact/Contact";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";

const sections = [Projects, About, Education, Skills, Certificates];
const particles = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 37.17 + 9) % 100}%`,
  top: `${(index * 23.61 + 2) % 100}%`,
  width: 1 + index % 5,
  height: 1 + index % 5,
  "--ember-travel": `${(index % 9 - 4) * 13}px`,
  animationDelay: `-${index * 0.67}s`,
  animationDuration: `${8 + index % 7}s`,
}));

function Portfolio() {
  const reducedMotion = useReducedMotion();
  const { portfolioData } = usePortfolio();

  const publishedSections = portfolioData.customSections.filter((section) => section.published === true);
  const content = [
    ...sections.map((Section) => ({ key: Section.name, element: <Section /> })),
    ...publishedSections.map((section) => ({
      key: section.id,
      element: <CustomSection section={section} />,
    })),
    { key: "Contact", element: <Contact /> },
  ];

  return (
    <div className="cinematic-portfolio">
      <div className="portfolio-atmosphere" aria-hidden="true">
        {particles.map((style, index) => <i key={index} style={style} />)}
      </div>
      {!reducedMotion && (
        <div className="portfolio-intro" aria-hidden="true">
          {portfolioData.profile.name || "Pathuri Sujith Reddy"}
        </div>
      )}
      <Navbar />
      <main>
        <Hero />
        {content.map(({ key, element }) => (
          <motion.div
            key={key}
            initial={reducedMotion ? false : { opacity: 0.4, y: 28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55 }}
          >
            {element}
          </motion.div>
        ))}
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}

export default Portfolio;
