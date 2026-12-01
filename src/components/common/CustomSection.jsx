import { FiAward, FiBriefcase, FiCode, FiEdit3, FiExternalLink, FiHeart, FiMessageSquare, FiMic, FiUsers } from "react-icons/fi";
import { getSectionTemplate } from "../../data/sectionTemplates";

const entryStyles = {
  experience: { icon: FiBriefcase },
  conference: { icon: FiUsers, linkLabel: "Event Details" },
  achievement: { icon: FiAward, linkLabel: "View Announcement" },
  hackathon: { icon: FiAward, linkLabel: "View Competition" },
  openSource: { icon: FiCode, linkLabel: "View Contribution" },
  writing: { icon: FiEdit3, linkLabel: "Read Publication" },
  volunteering: { icon: FiHeart, linkLabel: "Visit Organization" },
  workshop: { icon: FiMic, linkLabel: "View Slides or Recording" },
  testimonial: { icon: FiMessageSquare, linkLabel: "View Source" },
};

const dateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}

function SectionLink({ href, children }) {
  if (!/^https?:\/\//i.test(href ?? "")) return null;
  return <a href={href} target="_blank" rel="noreferrer" className="btn btn-secondary">{children}<FiExternalLink aria-hidden="true" /></a>;
}

export default function CustomSection({ section }) {
  const { id, title, type, content } = section;
  const experience = type === "experience";
  const { icon: Icon, linkLabel } = Object.hasOwn(entryStyles, type) ? entryStyles[type] : {};
  const dates = experience || type === "volunteering"
    ? [formatDate(section.startDate), section.current ? "Present" : formatDate(section.endDate)].filter(Boolean).join(" to ")
    : formatDate(section.eventDate);
  const detail = experience
    ? [section.company, section.employmentType]
    : [section.organizer, section.role];
  const metadata = [...detail, dates].filter(Boolean).join(" \u00b7 ");

  return (
    <section className="section" aria-labelledby={`custom-heading-${id}`}>
      <div className="section-container">
        <div className="section-heading">
          <h2 id={`custom-heading-${id}`}>{Icon ? getSectionTemplate(type).label : title}</h2>
          <div className="heading-line" />
        </div>

        {Icon ? (
          <article className={`custom-entry${experience ? " custom-entry-experience" : ""}`}>
            <Icon className="custom-entry-icon" aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              {metadata && <p className="custom-entry-meta">{metadata}</p>}
              {section.presentation && <p className="custom-entry-content">{section.presentation}</p>}
              {content && <p className="custom-entry-content">{content}</p>}
              {(section.certificateUrl || section.eventUrl) && (
                <div className="custom-entry-links">
                  <SectionLink href={section.certificateUrl}>View Certificate</SectionLink>
                  <SectionLink href={section.eventUrl}>{linkLabel || "View Details"}</SectionLink>
                </div>
              )}
            </div>
          </article>
        ) : <p className="custom-section-content">{content}</p>}
      </div>
    </section>
  );
}
