import type { Item } from "@/types/carousel";

export const headShake = {
  autoplay: false,
  delay: 5000,
  hover: "glow" as const,
  selected: {
    animation: "animate__animated animate__headShake",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__backOutUp",
    in: "animate__animated animate__backInUp",
    initial: "animate__animated animate__backInUp",
  },
} as const;