import { useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";

import { countryCallingCodes } from "../../data/countryCallingCodes";
import { sendContactMessage } from "../../firebase/messageService";

function ContactForm() {
  const [region, setRegion] = useState("IN");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] =
    useState("");

  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const { code } = countryCallingCodes.find((option) => option.region === region);
      await sendContactMessage({ ...formData, mobile: `${code}${formData.mobile}` });
      setFormData({ name: "", email: "", mobile: "", subject: "", message: "" });
      setSuccessMessage("Your message has been sent successfully.");
    } catch (error) {
      console.error("Contact message failed", error.code || error.name);
      setErrorMessage(
        error.code === "permission-denied"
          ? "The contact form is currently unavailable. Please use the email or mobile link in Contact."
          : "Your message could not be sent. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label>
          Name <span>*</span>
        </label>

        <input
          type="text"
          name="name"
          maxLength={120}
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
        />
      </div>

      <div className="form-group">
        <label>
          Email <span>*</span>
        </label>

        <input
          type="email"
          name="email"
          maxLength={254}
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-mobile">Mobile number <span>*</span></label>
        <div className="contact-phone-fields">
          <select
            aria-label="Country calling code"
            autoComplete="tel-country-code"
            value={region}
            onChange={(event) => {
              setRegion(event.target.value);
              setSuccessMessage("");
              setErrorMessage("");
            }}
          >
            {countryCallingCodes.map(({ region, code, label }) => (
              <option key={region} value={region}>{label} ({code})</option>
            ))}
          </select>
          <input
            id="contact-mobile"
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Mobile number"
            pattern="[0-9]{6,14}"
            maxLength={14}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>
          Subject <span>*</span>
        </label>

        <input
          type="text"
          name="subject"
          maxLength={200}
          value={formData.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          required
        />
      </div>

      <div className="form-group">
        <label>
          Message <span>*</span>
        </label>

        <textarea
          name="message"
          maxLength={5000}
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message here..."
          rows="6"
          required
        />
      </div>

      <button
        type="submit"
        className="send-message-btn"
        disabled={sending}
      >
        <FiSend />
        {sending ? "Sending?" : "Send Message"}
      </button>

      <div role="status">
        {successMessage && (
          <p className="contact-feedback contact-success">
            <FiCheckCircle aria-hidden="true" /> {successMessage}
          </p>
        )}
      </div>
      {errorMessage && (
        <p className="contact-feedback contact-error" role="alert">{errorMessage}</p>
      )}
    </form>
  );
}

export default ContactForm;