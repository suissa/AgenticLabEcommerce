import type { Item } from "@/types/carousel";

export const flash = {
  autoplay: true,
  delay: 5000,
  hover: "glow" as const,
  selected: {
    animation: "animate__animated animate__flash",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__backOutLeft",
    in: "animate__animated animate__backInLeft",
    initial: "animate__animated animate__backInLeft",
  },
} as const;