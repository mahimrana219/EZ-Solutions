import type { Client, Testimonial } from "./types";

export const testimonialsSection = {
  label: "Client Testimonials",
  heading: "Words from those we've partnered with",
};

export const testimonials: Testimonial[] = [
  { quote: "Since partnering with EZ Solutions, we've seen a significant improvement in our operations. Their ERP platform streamlined our processes, reduced costs, and gave us real-time visibility across our supply chain.", name: "Darren Chan", role: "Operations Director" },
  { quote: "EZ Solutions has been a game changer for our business. Their software and state-of-the-art technology allowed us to focus on our core activities while the platform handled everything seamlessly.", name: "Samuels J", role: "CEO, Retail Brand" },
  { quote: "As a startup CPG company, we needed software that would help us compete with larger players. EZ Solutions delivered exactly that — supporting us at every step of our business journey.", name: "Helena Rogers", role: "Founder" },
  { quote: "EZ Solutions exceeded our expectations in every way. Their ERP system provided valuable insights and real-time tracking across logistics, warehousing, and distribution.", name: "Tom Lee", role: "Operations Manager" },
];

export const clientsSection = {
  label: "Our Clients",
  heading: "Trusted by growing brands and operators",
};

/**
 * Exactly as listed on the live CMS. The logo files do NOT match the names
 * (Harbor Medical Supply = soda-can art, Atlas Freight Group = "Sparkling Jewelry Inc." logo),
 * and the third entry is a placeholder. Needs real logos before launch.
 */
export const clients: Client[] = [
  { name: "Harbor Medical Supply", logo: "/clients/harbor-medical-supply.jpg", icon: "medical", needsReview: true },
  { name: "Atlas Freight Group", logo: "/clients/atlas-freight-group.webp", icon: "freight", needsReview: true },
];
