// Team members, photos and lines from the team section on jems-and-jewels.vercel.app
// (lines lightly adapted from jewellery-only wording to EZ Solutions' wider industries).
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  tags: string[];
  photo: string;
}

export const teamSection = {
  label: "Our Team",
  heading: "The people behind EZ Solutions",
  body: "Leadership, logistics, engineering, quality assurance, design and marketing: one team building a connected platform for growing businesses.",
};

export const team: TeamMember[] = [
  {
    name: "Irfan Zafar",
    role: "CEO / Founder",
    bio: "Leads company direction and keeps product, logistics and customer rollouts aligned with our clients' real workflows.",
    tags: ["Supply chain", "Logistics"],
    photo: "/images/team/irfan.webp",
  },
  {
    name: "Adnan Zafar",
    role: "Procurement and Logistics Head",
    bio: "Owns procurement flows and the system design that connects inventory, APIs and day-to-day logistics.",
    tags: ["System design", "APIs"],
    photo: "/images/team/adnan.webp",
  },
  {
    name: "Saad",
    role: "Senior Developer",
    bio: "Builds and hardens core platform features across the stack with a focus on reliability.",
    tags: ["Platform", "Reliability"],
    photo: "/images/team/saad.webp",
  },
  {
    name: "Kavita Luhana",
    role: "Full Stack Developer",
    bio: "Ships end-to-end product work, from polished interfaces to the services and data behind them.",
    tags: ["Frontend", "Backend"],
    photo: "/images/team/kavita.webp",
  },
  {
    name: "Syed Dawood",
    role: "Quality Assurance",
    bio: "Tests releases across browsers and workflows so inventory, procurement and reporting tools stay dependable.",
    tags: ["QA tester", "Software testing"],
    photo: "/images/team/syed-dawood.webp",
  },
  {
    name: "Mahim Rana",
    role: "Designer & Editor",
    bio: "Crafts marketing and product experiences on the live site, and edits the visuals and content behind them.",
    tags: ["Designing", "Editing"],
    photo: "/images/team/mahim-v2.webp",
  },
  {
    name: "Areeb Ahmed",
    role: "Social Media Manager & SEO",
    bio: "Runs our social channels and search visibility, so the right businesses find EZ Solutions online.",
    tags: ["Social media", "SEO"],
    photo: "/images/team/areeb.webp",
  },
];
