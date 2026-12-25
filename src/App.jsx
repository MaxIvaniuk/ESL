import { useState } from "react";
import { tutorConfig } from "./config/tutorConfig";
import { handleBookingClick, getMailtoLink } from "./services/bookingService";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PricingCard } from "./components/PricingCard";
import { FaqAccordion } from "./components/FaqAccordion";
import { Modal } from "./components/Modal";

export default function App() {
  const [modalSessionId, setModalSessionId] = useState(null);

  const onBookClick = (sessionId) => {
    handleBookingClick(sessionId, (id) => setModalSessionId(id));
  };

  return (
    <>
      <Navbar onBookClick={onBookClick} />

      <main>
        <Hero onBookClick={onBookClick} />
        
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>Is this right for you?</h2>
            </div>
            <div className="grid-3">
              {tutorConfig.audienceCards.map((card) => (
                <div key={card.title} className={`accent-card ${card.accent}`}>
                  <span className="card-icon" aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Simple, flexible, zero pressure.</h2>
            </div>
            <div className="steps-grid">
              {tutorConfig.steps.map((step) => (
                <div key={step.num} className="step-card">
                  <span className={`step-circle ${step.color}`}>{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container">
            <div className="about-banner">
              <h2>Hi, I&apos;m {tutorConfig.firstName}!</h2>
              <p>
                I&apos;m a native English speaker from {tutorConfig.location}. Now
                that I have a quieter schedule, I enjoy meeting people from around
                the world and helping them sound more natural and relaxed in
                English.
              </p>
              <p>
                I&apos;m patient, curious, and always happy to talk about{" "}
                {tutorConfig.interests}.
              </p>
              <div className="trust-pills">
                <span className="pill pill-green">✓ Clear American accent</span>
                <span className="pill pill-green">✓ Patient &amp; easygoing</span>
                <span className="pill pill-green">✓ Flexible MST hours</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Simple Rates</h2>
              <p>Need to reschedule? Just give 24 hours&apos; notice.</p>
            </div>
            <div className="grid-2">
              {tutorConfig.pricing.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  onBookClick={onBookClick}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
            </div>
            <FaqAccordion items={tutorConfig.faqs} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © 2026 {tutorConfig.brandName} •{" "}
          <a href={getMailtoLink()}>{tutorConfig.email}</a> •{" "}
          {tutorConfig.availability}
        </div>
      </footer>

      <Modal
        sessionId={modalSessionId}
        onClose={() => setModalSessionId(null)}
      />
    </>
  );
}
