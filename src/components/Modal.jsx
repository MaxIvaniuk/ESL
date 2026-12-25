import { tutorConfig } from "../config/tutorConfig";
import { getMailtoLink } from "../services/bookingService";

export function Modal({ sessionId, onClose }) {
  if (!sessionId) return null;

  const isIntro = sessionId === "intro";
  const title = isIntro ? "Book Your Free Intro Call" : "Book a 50-Minute Session";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>
          To connect live scheduling, paste your Cal.com or Calendly link into{" "}
          <code>src/config/tutorConfig.js</code> under <code>bookingUrl</code>.
          In the meantime, students can reach out directly by email.
        </p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <a
            href={getMailtoLink(title)}
            className="btn btn-primary"
          >
            Email {tutorConfig.firstName}
          </a>
        </div>
      </div>
    </div>
  );
}
