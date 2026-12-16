import type { Industry } from "./types";

const img = (i: number, v: string) => `https://ez-solutions.co/api/cms-image/industries.items.${i}.img?v=${v}`;

export const industriesSection = {
  label: "Industries We Serve",
  heading: "Software solutions for every industry.",
};

export const industries: Industry[] = [
  { name: "Food & Beverage", description: "Optimization software for chill, frozen, and F&B operations", image: img(0, "1784039125687") },
  { name: "Healthcare & Medical", description: "Software solutions for regulated medical industries", image: img(1, "1784100867154") },
  { name: "Travel & Accessories", description: "Travel solutions and accessory brand platforms", image: img(2, "1784039047139") },
  { name: "Consumer Packaged Goods", description: "Ideal for startup CPG companies at every business step", image: img(3, "1784038954918") },
  { name: "Electronics & Parts", description: "Inventory, distribution, and parts management software", image: img(4, "1784038632847") },
  { name: "eCommerce & Retail", description: "Seamless commerce and fulfillment integration", image: img(5, "1784038718382") },
  { name: "Procurement", description: "End-to-end procurement software for vendor management and purchasing", image: img(6, "1784038879591") },
  { name: "Jewelry, Stones & Diamonds", description: "Inventory, grading, and distribution software for gemstones and fine jewelry", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800" },
];
