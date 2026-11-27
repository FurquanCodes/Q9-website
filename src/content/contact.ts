export const CONTACT_SUBJECTS = [
  "General inquiry",
  "Partnership",
  "Careers",
  "Feedback",
  "Other",
] as const;

export const contactContent = {
  hero: {
    eyebrow: "Contact",
    title: "Let's build something useful.",
    subtitle:
      "Have a mobile app idea, partnership inquiry, or feedback on our products? Reach out directly to our Rawalpindi studio.",
    availability: {
      responseLabel: "Response time",
      responseValue: "Within 1 business day",
      timezoneLabel: "Studio timezone",
      timezoneValue: "Rawalpindi · PKT (UTC+5)",
    },
  },
  channels: {
    heading: "Direct channels",
    emailLabel: "Email",
    phoneLabel: "Phone",
    officeLabel: "Studio office",
    linkedinLabel: "LinkedIn",
    linkedinValue: "Q9 Technologies",
    whatsappLabel: "WhatsApp",
  },
  hours: {
    title: "Studio hours",
    weekdaysLabel: "Monday – Friday",
    weekdaysValue: "09:00 – 18:00 PKT",
    weekendLabel: "Saturday – Sunday",
    weekendValue: "By scheduled appointment",
  },
  form: {
    heading: "Send a message",
    subtitle: "Tell us what you're working on and we'll follow up directly.",
    reassurance: "Direct reply from our studio team",
    submitLabel: "Send message",
    submittingLabel: "Sending...",
    successTitle: "Message received",
    resetLabel: "Send another message",
  },
  location: {
    eyebrow: "Studio location",
    title: "Visit us in Rawalpindi",
    actionLabel: "Open in Google Maps",
  },
} as const;
