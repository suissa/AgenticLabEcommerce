import type { Item } from "@/types/carousel";

export const tada = {
  autoplay: true,
  delay: 5000,
  hover: "scaleUp" as const,
  selected: {
    animation: "animate__animated animate__tada",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__backOutLeft",
    in: "animate__animated animate__backInLeft",
    initial: "animate__animated animate__backInLeft",
  },
} as const;