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
    src: "/images/products/cpg-v2.webp",
    width: 1600,
    height: 1000,
    alt: "Tall warehouse racks stacked with packaged consumer goods",
    blurDataURL: "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAQCdASoQAAoAAsBMJQBOgB4OuyJQC8AA/AJxJkt0668Z6z8/fujoga+wj9fY0TUhq4DU3HEQIRMwnR8tVfGssF99ZZteOXtw2fY26IMJtfllcpVykQi3BtiKsvy2PkAAAA==",
    source: "https://www.pexels.com/photo/5156696/",
  },
  "medical": {
    src: "/images/products/medical-v2.webp",
    width: 1600,
    height: 1066,
    alt: "Medical supplies laid out: gloves, masks, bandages, swabs and tablets",
    blurDataURL: "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACQAQCdASoQAAsAAsBMJaQAApJrq4AA/vBMoUPOM1J/Qn15kaFitRUCivHn0X+gluxT2NgxSrgWv2oC6gFiiTOpxwAAAA==",
    source: "https://www.pexels.com/photo/31837694/",
  },
  "supply-chain": {
    src: "/images/products/supply-chain-v2.webp",
    width: 1440,
    height: 960,
    alt: "Pallets of boxed goods in a warehouse, ready to ship",
    blurDataURL: "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADQAQCdASoQAAsAAsBMJbACdAB77Pa9AAD+73IhdA4AJfIUCTPw5IRVLt+0j0Ps2LNTj3okKKVSGTtBfJMvoyq0W1+9upcgd32F3Yuc1rL6U/P5fAAAAA==",
    source: "https://www.pexels.com/photo/34221998/",
  },
  "integration": {
    src: "/images/products/integration-v2.webp",
    width: 1600,
    height: 1066,
    alt: "Laptop on a desk showing software code and live system data",
    blurDataURL: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAsAAsBMJbACdFQAA69LftTtIAD++dGA0klK6kndEwMkWe7RkZxlF2z2u9GO3cY7qpJwJxmcT7YYuaT0WrccbklLjc0sOkiU7iwpexc9msAA",
    source: "https://www.pexels.com/photo/34803994/",
  },
  "analytics": {
    src: "/images/products/dashboard-v2.webp",
    width: 1600,
    height: 1120,
    alt: "Business report with charts and figures beside a laptop",
    blurDataURL: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoQAAsAAsBMJZQAAuGzGMqgAAD+91cPt8+pevNm7qFJ+8BQ+YW9gXc+FTIhb2X6R9+mpRmQERF8K+A/pQr/sAAA",
    source: "https://www.pexels.com/photo/6801643/",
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
    src: "/images/products/food-production-v2.webp",
    width: 1600,
    height: 1201,
    alt: "Bottles moving along an automated beverage bottling line",
    blurDataURL: "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoQAAwAAsBMJaQAD5JsMposvPygAPffsEdTsAas9KTfAPyuwZwuMC9+JQazfJjf2hpNUmqYUheUrzeX9wnZU7KzSyZoBNbBJUs+hEsowb7+s010rnhwAA==",
    source: "https://www.pexels.com/photo/38336747/",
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
