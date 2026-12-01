import { useEffect, useState } from "react";
import {
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiUser,
  FiTrash2,
} from "react-icons/fi";

import { deleteContactMessage, subscribeToContactMessages } from "../../../firebase/messageService";
import usePortfolio from "../../../hooks/usePortfolio";

function ManageMessages() {
  const {
    portfolioData,
    setMessages,
  } = usePortfolio();

  const [inbox, setInbox] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const legacyMessages = portfolioData?.messages || [];
  const messages = [...inbox, ...legacyMessages];

  useEffect(() => subscribeToContactMessages(
    (items) => {
      setInbox(items);
      setLoading(false);
    },
    () => {
      setError("Could not load new messages.");
      setLoading(false);
    }
  ), []);

  async function deleteMessage(message) {
    try {
      if (legacyMessages.includes(message)) {
        await setMessages(legacyMessages.filter((item) => item.id !== message.id));
      } else {
        await deleteContactMessage(message.id);
      }
    } catch {
      setError("Could not delete the message.");
    }
  }

  return (
    <section>
      <div className="admin-page-header">
        <h1>Messages</h1>

        <p>
          View messages submitted through
          your portfolio.
        </p>
      </div>

      {error && <p role="alert">{error}</p>}
      {loading && <p role="status">Loading messages?</p>}

      {messages.length === 0 && !loading && !error ? (
        <div className="admin-empty-state">
          <FiMail className="admin-empty-icon" />

          <h3>No messages yet</h3>

          <p>
            Messages submitted through your
            contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="admin-message-list">
          {messages.map((message) => (
            <article
              className="admin-message-card"
              key={message.id}
            >
              <header className="admin-message-header">
                <div className="admin-message-sender">
                  <span className="admin-message-icon"><FiUser aria-hidden="true" /></span>
                  <div>
                    <h3>{message.name}</h3>
                    {message.date && <p>{message.date}</p>}
                  </div>
                </div>
                <button
                  type="button"
                  className="admin-delete-button"
                  aria-label={`Delete message from ${message.name}`}
                  title="Delete message"
                  onClick={() => deleteMessage(message)}
                >
                  <FiTrash2 aria-hidden="true" />
                </button>
              </header>

              {(message.mobile || message.email) && (
                <div className="admin-message-actions">
                  {message.mobile && (
                    <a className="admin-message-action" href={`tel:${message.mobile.replace(/[^+\d]/g, "")}`}>
                      <span className="admin-message-icon"><FiPhone aria-hidden="true" /></span>
                      <span><strong>Call</strong><span>{message.mobile}</span></span>
                    </a>
                  )}
                  {message.email && (
                    <a className="admin-message-action" href={`mailto:${encodeURIComponent(message.email).replace(/%40/g, "@")}`}>
                      <span className="admin-message-icon"><FiMail aria-hidden="true" /></span>
                      <span><strong>Email</strong><span>{message.email}</span></span>
                    </a>
                  )}
                </div>
              )}

              <div className="admin-message-body">
                <div className="admin-message-body-header">
                  <FiMessageSquare aria-hidden="true" />
                  <h4>{message.subject || "Message"}</h4>
                </div>
                <p>{message.message}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ManageMessages;