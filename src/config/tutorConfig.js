export const tutorConfig = {
  brandName: "English with Shane",
  fullName: "Shane Harris",
  firstName: "Shane",
  initials: "SH",
  photoUrl: "", // Put a URL or "/shane.jpg" (placed in public/) later
  location: "Idaho, USA",
  formerRole: "retired professional",
  interests: "traveling, hiking, and riding bikes",
  bookingUrl: "", // Paste Cal.com or Calendly URL here when ready
  email: "shane@example.com",
  availability: "Tue–Thu, mornings MST",

  hobbies: [
    { label: "✈️ Travel", style: "pill-sky" },
    { label: "🥾 Hiking", style: "pill-orange" },
    { label: "🚴 Biking", style: "pill-green" },
  ],

  audienceCards: [
    {
      icon: "💬",
      accent: "orange",
      title: "Know grammar, freeze when speaking?",
      text: "You can read and write well, but real-time conversations still feel awkward. We bridge that gap.",
    },
    {
      icon: "✈️",
      accent: "sky",
      title: "Preparing for travel or work?",
      text: "Practice small talk, interviews, or casual chats before you head out into the real world.",
    },
    {
      icon: "🌿",
      accent: "green",
      title: "Tired of rigid language apps?",
      text: "Skip the streaks and generic lessons. Talk about news, culture, hiking, or whatever you care about.",
    },
  ],

  steps: [
    {
      num: "1",
      color: "orange",
      title: "Pick a time",
      text: "Choose a 20- or 50-minute slot. Times automatically adjust to your local time zone.",
    },
    {
      num: "2",
      color: "sky",
      title: "We just talk",
      text: "Meet on Zoom or Google Meet. Pick a topic—or let me bring a fun article to start.",
    },
    {
      num: "3",
      color: "green",
      title: "Get light notes",
      text: "I jot down natural phrasings and key corrections so you can stay focused on speaking.",
    },
  ],

  pricing: [
    {
      id: "intro",
      title: "Intro Call",
      price: "Free",
      duration: "20 minutes",
      description:
        "Quick chat to check your goals, your speaking level, and make sure we're a good fit.",
      cta: "Book Intro Call",
      featured: false,
      badge: "NO COST",
    },
    {
      id: "session",
      title: "Conversation Session",
      price: "$25",
      duration: "50 minutes",
      description:
        "1-on-1 guided conversation, gentle real-time corrections, and a short summary of new phrases.",
      cta: "Book a Session →",
      featured: true,
      ribbon: "Most Popular",
    },
  ],

  faqs: [
    {
      q: "What English level do I need?",
      a: "These sessions work best for intermediate to advanced speakers who can hold a basic conversation and want to build fluency, confidence, and natural phrasing.",
    },
    {
      q: "Do you assign homework or follow a textbook?",
      a: "No textbooks. If you want something to prep with, I can send a short article or video before we talk—otherwise, we just chat.",
    },
    {
      q: "What do I need for the call?",
      a: "Just a stable internet connection, a microphone (headphones help), and Zoom or Google Meet.",
    },
    {
      q: "How do payments work?",
      a: "Payment is handled securely when you book your slot.",
    },
  ],
};
