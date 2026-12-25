import { tutorConfig } from "../config/tutorConfig";

export function Hero({ onBookClick }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-badge">
            🇺🇸 Native Speaker • {tutorConfig.location}
          </span>
          <h1>
            Speak English with confidence —{" "}
            <span className="highlight-underline">like talking to a friend.</span>
          </h1>
          <p className="hero-sub">
            Relaxed 1-on-1 conversation sessions. No boring textbooks—just real
            stories, travel, hiking, and everyday English.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => onBookClick("intro")}
            >
              Book a 20-Min Free Intro →
            </button>
            <a href="#how-it-works" className="btn btn-outline-sky">
              See how it works ↓
            </a>
          </div>
        </div>

        <div className="spotlight-wrap">
          <div className="spotlight-blob blob-orange" aria-hidden="true" />
          <div className="spotlight-blob blob-green" aria-hidden="true" />
          <div className="polaroid-card">
            <div className="polaroid-photo">
              {tutorConfig.photoUrl ? (
                <img src={tutorConfig.photoUrl} alt={tutorConfig.fullName} />
              ) : (
                <span className="polaroid-initials">{tutorConfig.initials}</span>
              )}
            </div>
            <h3>{tutorConfig.fullName}</h3>
            <p className="polaroid-role">Your Friendly Conversation Partner</p>
            <div className="hobby-pills">
              {tutorConfig.hobbies.map((hobby) => (
                <span key={hobby.label} className={`pill ${hobby.style}`}>
                  {hobby.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
