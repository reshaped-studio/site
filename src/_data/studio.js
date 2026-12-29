// Content and contact details for the landing page. Edit this file to change
// services, prices, or how people book.

const email = "hello@reshaped.studio";

// The calendar that every "Book" button opens, such as a Google Calendar
// appointment page, Calendly, or Cal.com link. While this is empty, the buttons
// open an email that is already addressed and started.
const bookingUrl = "";

const mailto = (topic) => {
  const subject = topic ? `Free consultation: ${topic}` : "Free consultation";
  const body = [
    "Hi Aaron,",
    "",
    "I'd like to set up a free 30-minute consultation.",
    "",
    "My business:",
    "What I need help with:" + (topic ? ` ${topic}` : ""),
    "Times that work for me:",
    "",
  ].join("\r\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const services = [
  {
    id: "tune-up",
    name: "Website tune-up",
    price: 750,
    gets: ["A site that’s quick and easy to use on phones", "Key information that’s easy to find", "Small fixes you’ve been putting off"],
    image: "service-tune-up",
    alt: "A laptop and phone showing a website, with a magnifying glass and a toolbox",
  },
  {
    id: "automation",
    name: "Business automation",
    price: 1500,
    gets: ["Bookings and reminders that run on their own", "Follow-ups that don’t get lost", "Details you type once, not three times"],
    image: "service-automation",
    alt: "A paper planner and a coffee, connected by arrows to a calendar, a document, and a customer card",
  },
  {
    id: "website",
    name: "Website design & development",
    price: 2500,
    gets: ["A site that shows off your best work", "An easy way for customers to book", "Pages you can update yourself"],
    image: "service-website",
    alt: "A shop with a striped awning beside the plan for its website",
  },
  {
    id: "software",
    name: "Custom software",
    price: 5000,
    gets: ["One tool built around your team", "Job details in one place", "A clear view of what’s next"],
    image: "service-software",
    alt: "Blueprints, a ruler, and a notebook beside a project management screen",
  },
];

module.exports = {
  name: "Reshaped Studio",
  title: "Reshaped Studio · Websites and software for small businesses",
  description:
    "Websites, booking tools, and custom software for small businesses in Powder Springs and metro Atlanta. Projects start at $750. Book a free consultation.",
  email,
  bookingUrl,
  book: bookingUrl || mailto(),
  services: services.map((s) => ({
    ...s,
    priceText: "$" + s.price.toLocaleString("en-US"),
    book: bookingUrl || mailto(s.name),
  })),
  employers: ["Amazon", "Indeed", "Redfin", "The Home Depot"],
};
