/** Licensed stock photos (Pexels, free licence). Sources listed in CREDITS.md. */
export type StockImageKey = "jewellery" | "cpg" | "medical" | "supply-chain" | "integration" | "analytics" | "procurement" | "spreadsheets" | "food-production";

export type StockImage = { src: string; width: number; height: number; alt: string; blurDataURL: string; source: string };

export const stockImages: Record<StockImageKey, StockImage> = {
  "jewellery": {
    src: "/images/products/jewellery.webp",
    width: 1600,
    height: 1070,
    alt: "Two diamond rings and a red rose on a white desk",
    blurDataURL: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoQAAsAA4BaJQBOgB6RPYWngAD+AbC52R5wDHNxUWPJKnOjdOoXPyuEQmXSvMALqm1SsZNbcIh5s5sEPVNYTQR1j+i7tQAA",
    source: "https://www.pexels.com/photo/5737315/",
  },
  "cpg": {
    src: "/images/products/cpg.webp",
    width: 1600,
    height: 900,
    alt: "Workers sorting tomatoes on a food processing line",
    blurDataURL: "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADQAQCdASoQAAkAA4BaJQBOgBel5iAboAD+v5/PYjBBrdM0vxwdqFSmikiJ3NDGZst1QdU+SLz0dMiQe0uL6j6rtYuLk63MtRxF6TUNTgAAAA==",
    source: "https://www.pexels.com/photo/8877378/",
  },
  "medical": {
    src: "/images/products/medical.webp",
    width: 1600,
    height: 1067,
    alt: "Red first aid kit and stethoscope on a light table",
    blurDataURL: "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAQCdASoQAAsAA4BaJbAAAumd+VYAAP7zc8BYN7R3qhtvCFgk6ihK4oWlJIH9naHt77QPUgMwikzNp4d88f/s4w84dk2sQAA=",
    source: "https://www.pexels.com/photo/5149759/",
  },
  "supply-chain": {
    src: "/images/products/supply-chain.webp",
    width: 720,
    height: 450,
    alt: "Stacked red shipping containers",
    blurDataURL: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoQAAoAA4BaJbACdADDlgHsAAD5bGXwSNhQuoHlqlLc+5YebsFvnrv2aiSwwvK8yk/LOO7jOvu9EPe4oZs911SH9PfzbkXSp9+1Pys81wrhLAAA",
    source: "https://www.pexels.com/photo/13443134/",
  },
  "integration": {
    src: "/images/products/integration.webp",
    width: 1488,
    height: 930,
    alt: "Red network cable with an RJ45 plug next to a black cable",
    blurDataURL: "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoQAAoAA4BaJYwC7ADL5abEgAAA+XmiWzC58kEmzyvqpWeK9lPWEaAh7lSU59gX0qZd2olTuw/7x9320kPvF+oJsn8f0mx8AGNzRfXbgAA=",
    source: "https://www.pexels.com/photo/4779730/",
  },
  "analytics": {
    src: "/images/products/dashboard.webp",
    width: 1040,
    height: 780,
    alt: "Laptop screen showing an analytics dashboard with charts and a world map",
    blurDataURL: "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAwAA4BaJYwCsADHo5HkdUnUwAD+8lcTvGxO4DMFkFoH5//E99YbEMlNcUjW6nXY+9skn7fiN1r61aJb3VFNyfOY48k7ni2ZAhtrQYAAAA==",
    source: "https://www.pexels.com/photo/577210/",
  },
  "procurement": {
    src: "/images/products/procurement.webp",
    width: 1600,
    height: 1200,
    alt: "Hand pointing at the line items of an invoice on a clipboard",
    blurDataURL: "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoQAAwAA4BaJbACdAEesFcJXAAA/gkpt03hhi4qmUu2g6WFSnhul75+hyzh7ErdQm87OT3tfZAFu+lse5GeqGZJjTXwbNIE+9zTwDTfDgAAAA==",
    source: "https://www.pexels.com/photo/7688187/",
  },
  "spreadsheets": {
    src: "/images/products/spreadsheets.webp",
    width: 1600,
    height: 1056,
    alt: "Person working on a colour-coded spreadsheet on a laptop beside office binders",
    blurDataURL: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwAgCdASoQAAsAA4BaJZgCdAYwnwJLMZ+kAAD8Iud2pgumI0+pWWqw25CMN2+XpRO8brHfwMM18DjZUR32akg4/GpIDnPc4ddtgihLWHL0Af38mUsSpNiU0pybGZXYInRhQAAA",
    source: "https://www.pexels.com/photo/8296982/",
  },
  "food-production": {
    src: "/images/products/food-production.webp",
    width: 1600,
    height: 828,
    alt: "Workers sorting fresh fruit on conveyor belts in a packing facility",
    blurDataURL: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQAgCdASoQAAgAA4BaJbACdAEf1x/xCp0AAOItm45XGSv6F91rFzyzYcK/t5zz5UdDx6DpsfOkjtHsWYvVGrfV7glzPm7EODWPrXEpZE76BsC3zTLll5pytSaz/JHfsoqID1Kl6+AAAA==",
    source: "https://www.pexels.com/photo/32578355/",
  },
};

/** Hero photos of the service pages, keyed by service slug (Pexels, see CREDITS.md). */
export const serviceImages: Record<string, StockImage> = {
  "website-development": {
    src: "/images/services/website-v2.webp",
    width: 1220,
    height: 750,
    alt: "Website page layouts being designed on a large monitor",
    blurDataURL: "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAQCdASoQAAoAA4BaJaQAApKItl0bQAD+reihPdyYPM88mg89zuA6hH5htHUI3fjqHsSQ3PQwVtNVRLh7zwhnnHY2Chvk4/oJtM2OlA7FwJporFdxHoUAAAA=",
    source: "https://www.pexels.com/photo/326512/",
  },
  "custom-software-saas": {
    src: "/images/services/custom-software-saas.webp",
    width: 1600,
    height: 1068,
    alt: "Developer typing code at a desk in a bright, colourful office",
    blurDataURL: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAwAgCdASoQAAsAA4BaJYwC7AYrw4UPiThcAAD+8ItXs2Oa3yoIr+PCb/YZxdUhd4GqlvUmCv+vbC4mzLbQ2EdJ/67PhVo6k1f0pnHv3zVBsZX/Jc2K+CitPmBEMAYDzHtP7fBzBpU7PfroFPjFJ/JnPWw2QmrMe0AyoGUzAU4GAA==",
    source: "https://www.pexels.com/photo/7988080/",
  },
  "ui-ux-design": {
    src: "/images/services/ui-ux-design.webp",
    width: 1600,
    height: 1067,
    alt: "Hand-drawn website wireframe sketches on paper",
    blurDataURL: "data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAADQAQCdASoQAAsAA4BaJaQAAudpbguAAAD+8dRlmIORC2ZpqEWhBwAA",
    source: "https://www.pexels.com/photo/196645/",
  },
  "social-media-management": {
    src: "/images/services/social-media-management.webp",
    width: 1600,
    height: 1066,
    alt: "Creator recording a short video on a phone inside a ring light",
    blurDataURL: "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoQAAsAA4BaJZACdAYt9zcyuSk4aADdBLPO9DY6yj8dR6qBism36lQ0v1oaOhnHEyxsy97QpbMga2E/TS7yqcKoI+kho5cwcw6TJc4Rm35XPlJW467VwAAA",
    source: "https://www.pexels.com/photo/7480538/",
  },
  "video-editing": {
    src: "/images/services/video-editing.webp",
    width: 1600,
    height: 880,
    alt: "Colourful video editing timeline on a monitor",
    blurDataURL: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoQAAkAA4BaJYgCsAEN1WvYAAD+9rBIbleYcwl5m7Jfm4drZ1Jzut3DEYpe6qlXKLP1RUf0VUDu+Fu+jv11BFCMpyiwoxtVf7psUsH3usRp65oA",
    source: "https://www.pexels.com/photo/31718971/",
  },
  "seo": {
    src: "/images/services/seo-v2.webp",
    width: 1400,
    height: 942,
    alt: "Wooden letter tiles spelling SEO on a table",
    blurDataURL: "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoQAAsAA4BaJZwAD4zQ1zuK/pdgAP2/zbSZhC7Gpv5T5LDudHB851qAMOc6R9oCDMtDMQv6nw17UP1Zkmv/sgBc6pOpCSECRx0FilDbgJYhuwvheB4AAA==",
    source: "https://www.pexels.com/photo/12813050/",
  },
};
