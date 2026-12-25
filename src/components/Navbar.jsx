import { tutorConfig } from "../config/tutorConfig";

export function Navbar({ onBookClick }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-dot" aria-hidden="true">☀️</span>
          <span>{tutorConfig.brandName}</span>
        </a>
        <nav className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#about">About {tutorConfig.firstName}</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onBookClick("intro")}
          >
            Book Free Chat →
          </button>
        </nav>
      </div>
    </header>
  );
}
