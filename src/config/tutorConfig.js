export const tutorConfig = {
  brandName: "English with Arthur",
  firstName: "Arthur",
  location: "Bristol, UK",
  formerRole: "retired civil engineer",
  introVideoUrl: "", // Paste YouTube/Loom embed URL later
  bookingUrl: "",    // Paste Cal.com or Calendly link later
  email: "arthur@example.com",
  availability: "Tue–Thu, mornings GMT",

  pricing: [
    {
      id: "intro",
      title: "Intro Call",
      price: "Free",
      duration: "20 minutes",
      description: "Quick chat to check your goals, level, and make sure we're a good fit.",
      cta: "Book Intro Call",
      featured: false,
    },
    {
      id: "session",
      title: "Conversation Session",
      price: "$25",
      duration: "50 minutes",
      description: "1-on-1 guided conversation, gentle corrections, and a short summary of new phrases.",
      cta: "Book a Session",
      featured: true,
    },
  ],

  faqs: [
    {
      q: "What English level do I need?",
      a: "These sessions work best for intermediate to advanced speakers who want to build fluency and confidence.",
    },
    {
      q: "Do you assign homework or follow a textbook?",
      a: "No textbooks. If you'd like, I can send a short article before we talk—otherwise, we just chat.",
    },
    {
      q: "What do I need for the call?",
      a: "A stable internet connection, a microphone (headphones help), and Zoom or Google Meet.",
    },
  ],
};
