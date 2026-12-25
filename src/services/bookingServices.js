import { tutorConfig } from "../config/tutorConfig";

/**
 * Handles booking CTA clicks.
 * Opens external booking link if configured, otherwise triggers the fallback modal.
 */
export function handleBookingClick(sessionId, onOpenFallbackModal) {
  if (tutorConfig.bookingUrl) {
    const url = new URL(tutorConfig.bookingUrl);
    url.searchParams.set("type", sessionId);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
    return;
  }

  if (typeof onOpenFallbackModal === "function") {
    onOpenFallbackModal(sessionId);
  }
}

export function getMailtoLink(subject = "English Conversation Inquiry") {
  return `mailto:${tutorConfig.email}?subject=${encodeURIComponent(subject)}`;
}
