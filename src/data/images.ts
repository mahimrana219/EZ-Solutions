/** Licensed stock photos (Pexels, free licence). Sources listed in CREDITS.md. */
export type StockImageKey = "jewellery" | "cpg" | "medical" | "supply-chain";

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
};
