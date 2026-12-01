import { useState } from "react";
import { getSectionFields, sectionTemplates } from "../../../data/sectionTemplates";
import usePortfolio from "../../../hooks/usePortfolio";

export default function ManageSections() {
  const { portfolioData, loading, setCustomSections } = usePortfolio();

  if (loading) return <p role="status">Loading sections...</p>;

  return (
    <SectionsEditor
      savedSections={portfolioData.customSections}
      onSave={setCustomSections}
    />
  );
}

function SectionsEditor({ savedSections, onSave }) {
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const sections = draft ?? savedSections;

  function edit(nextSections) {
    setDraft(nextSections);
    setFeedback(null);
  }

  function changeField(id, field, value) {
    edit(sections.map((section) => section.id === id ? { ...section, [field]: value } : section));
  }

  function move(index, offset) {
    const next = [...sections];
    const [section] = next.splice(index, 1);
    next.splice(index + offset, 0, section);
    edit(next);
  }

  async function save(event) {
    event.preventDefault();
    if (saving) return;

    const cleaned = sections.map((section) => ({
      id: section.id,
      type: section.type || "text",
      published: section.published === true,
      ...Object.fromEntries(getSectionFields(section).map(({ key, type }) => [
        key,
        type === "checkbox" ? section[key] === true : (section[key] || "").trim(),
      ])),
    }));

    const invalid = cleaned.some((section) => getSectionFields(section).some(({ key, type, required }) => {
      const value = section[key];
      return (required && !value) || (type === "url" && value && !/^https?:\/\//i.test(value));
    }) || (section.endDate && section.endDate < section.startDate));

    if (invalid) {
      setFeedback({ error: true, text: "Check required fields, dates, and links. Links must start with https:// or http://." });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      await onSave(cleaned);
      setDraft(null);
      setFeedback({ error: false, text: "Sections saved." });
    } catch {
      setFeedback({ error: true, text: "Could not save sections. Your edits are still here." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="admin-page-header">
        <h1>Custom Sections</h1>
        <p>Published sections appear above Contact in the order shown here.</p>
      </div>

      <form className="admin-form admin-sections-form" onSubmit={save}>
        <fieldset disabled={saving} className="admin-sections-fields">
          {sections.map((section, index) => (
            <div className="admin-panel admin-section-card" key={section.id}>
              <div className="admin-form-group">
                <label htmlFor={`type-${section.id}`}>Content type</label>
                <select
                  id={`type-${section.id}`}
                  value={section.type ?? "text"}
                  required
                  onChange={(event) => changeField(section.id, "type", event.target.value)}
                >
                  <option value="" disabled>Select a content type</option>
                  {Object.entries(sectionTemplates).map(([value, template]) => (
                    <option key={value} value={value}>{template.label}</option>
                  ))}
                </select>
              </div>

              {section.type !== "" && (
                <div className="admin-form-grid">
                  {getSectionFields(section).map((field) => (
                    <SectionField
                      key={field.key}
                      section={section}
                      field={field}
                      onChange={(value) => changeField(section.id, field.key, value)}
                    />
                  ))}
                </div>
              )}

              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={section.published}
                  onChange={(event) => changeField(section.id, "published", event.target.checked)}
                />
                Show on portfolio
              </label>

              <div className="admin-section-actions">
                <button type="button" className="admin-cancel-button" disabled={index === 0} onClick={() => move(index, -1)}>Move up</button>
                <button type="button" className="admin-cancel-button" disabled={index === sections.length - 1} onClick={() => move(index, 1)}>Move down</button>
                <button type="button" className="admin-cancel-button" onClick={() => edit(sections.filter((item) => item.id !== section.id))}>Remove</button>
              </div>
            </div>
          ))}

          <div className="admin-section-actions">
            <button type="button" className="admin-cancel-button" onClick={() => edit([
              ...sections,
              { id: crypto.randomUUID(), type: "", published: false },
            ])}>Add section</button>
            <button type="submit" className="admin-button" disabled={draft === null}>{saving ? "Saving..." : "Save sections"}</button>
          </div>
        </fieldset>

        {feedback && (
          <p className={feedback.error ? "admin-error" : "admin-success"} role={feedback.error ? "alert" : "status"}>
            {feedback.text}
          </p>
        )}
      </form>
    </section>
  );
}

function SectionField({ section, field, onChange }) {
  const { key, label, type, options, required } = field;
  if (type === "checkbox") {
    return (
      <label className="admin-checkbox admin-full-field">
        <input type="checkbox" checked={section[key] === true} onChange={(event) => onChange(event.target.checked)} />
        {label}
      </label>
    );
  }

  const props = {
    id: `${key}-${section.id}`,
    value: section[key] || "",
    required,
    onChange: (event) => onChange(event.target.value),
  };

  return (
    <div className={`admin-form-group${type === "textarea" ? " admin-full-field" : ""}`}>
      <label htmlFor={props.id}>{label}</label>
      {options ? (
        <select {...props}>
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea {...props} rows={5} maxLength={5000} />
      ) : (
        <input {...props} type={type || "text"} maxLength={type === "url" ? 2048 : 120} min={key === "endDate" ? section.startDate || undefined : undefined} />
      )}
    </div>
  );
}
