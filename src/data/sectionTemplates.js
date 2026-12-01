export const sectionTemplates = {
  text: {
    label: "Text section",
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "content", label: "Content", type: "textarea", required: true },
    ],
  },
  experience: {
    label: "Work Experience",
    fields: [
      { key: "title", label: "Job title", required: true },
      { key: "company", label: "Company name", required: true },
      { key: "employmentType", label: "Employment type", options: ["Internship", "Part-time", "Full-time", "Contract"], required: true },
      { key: "startDate", label: "Joining date", type: "date", required: true },
      { key: "current", label: "Currently working here", type: "checkbox" },
      { key: "endDate", label: "End date", type: "date" },
      { key: "content", label: "Responsibilities or achievements", type: "textarea" },
    ],
  },
  conference: {
    label: "Conference",
    fields: [
      { key: "title", label: "Conference name", required: true },
      { key: "organizer", label: "Organizer" },
      { key: "eventDate", label: "Conference date", type: "date", required: true },
      { key: "role", label: "Your role", options: ["Attendee", "Speaker", "Presenter", "Organizer"], required: true },
      { key: "presentation", label: "Related project or presentation" },
      { key: "certificateUrl", label: "Certificate URL", type: "url" },
      { key: "eventUrl", label: "Event URL", type: "url" },
      { key: "content", label: "Summary", type: "textarea" },
    ],
  },
  achievement: {
    label: "Awards & Achievements",
    fields: [
      { key: "title", label: "Award or achievement", required: true },
      { key: "organizer", label: "Awarding organization" },
      { key: "eventDate", label: "Date received", type: "date" },
      { key: "eventUrl", label: "Announcement URL", type: "url" },
      { key: "content", label: "What you achieved", type: "textarea" },
    ],
  },
  hackathon: {
    label: "Hackathons & Competitions",
    fields: [
      { key: "title", label: "Competition name", required: true },
      { key: "organizer", label: "Organizer" },
      { key: "eventDate", label: "Competition date", type: "date" },
      { key: "role", label: "Your role or result" },
      { key: "presentation", label: "What your team built" },
      { key: "eventUrl", label: "Competition or submission URL", type: "url" },
      { key: "content", label: "Your contribution", type: "textarea" },
    ],
  },
  openSource: {
    label: "Open Source Contributions",
    fields: [
      { key: "title", label: "Contribution title", required: true },
      { key: "organizer", label: "Repository or organization", required: true },
      { key: "eventDate", label: "Contribution date", type: "date" },
      { key: "eventUrl", label: "Pull request or contribution URL", type: "url" },
      { key: "content", label: "What you contributed", type: "textarea", required: true },
    ],
  },
  writing: {
    label: "Articles & Publications",
    fields: [
      { key: "title", label: "Article or publication title", required: true },
      { key: "organizer", label: "Publication or platform" },
      { key: "eventDate", label: "Publication date", type: "date" },
      { key: "eventUrl", label: "Publication URL", type: "url", required: true },
      { key: "content", label: "Abstract or summary", type: "textarea" },
    ],
  },
  volunteering: {
    label: "Volunteer & Community Work",
    fields: [
      { key: "title", label: "Role", required: true },
      { key: "organizer", label: "Organization or community", required: true },
      { key: "startDate", label: "Start date", type: "date" },
      { key: "current", label: "Currently involved", type: "checkbox" },
      { key: "endDate", label: "End date", type: "date" },
      { key: "eventUrl", label: "Organization URL", type: "url" },
      { key: "content", label: "Activities and impact", type: "textarea" },
    ],
  },
  workshop: {
    label: "Workshops & Talks",
    fields: [
      { key: "title", label: "Workshop or talk title", required: true },
      { key: "organizer", label: "Host" },
      { key: "eventDate", label: "Date", type: "date" },
      { key: "role", label: "Your role", options: ["Speaker", "Facilitator", "Participant"], required: true },
      { key: "eventUrl", label: "Slides or recording URL", type: "url" },
      { key: "content", label: "Topic and audience", type: "textarea" },
    ],
  },
  testimonial: {
    label: "Recommendations",
    fields: [
      { key: "title", label: "Recommender name", required: true },
      { key: "role", label: "Recommender's role" },
      { key: "organizer", label: "Company or organization" },
      { key: "eventUrl", label: "Source URL", type: "url" },
      { key: "content", label: "Recommendation quote", type: "textarea", required: true },
    ],
  },
};

export function getSectionTemplate(type) {
  return Object.hasOwn(sectionTemplates, type) ? sectionTemplates[type] : sectionTemplates.text;
}

export function getSectionFields(section) {
  return getSectionTemplate(section.type).fields.filter(({ key }) => key !== "endDate" || !section.current);
}
