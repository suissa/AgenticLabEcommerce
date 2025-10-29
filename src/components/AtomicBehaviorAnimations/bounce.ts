import type { Item } from "@/types/carousel";

export const bounce = {
  autoplay: true,
  delay: 5000,
  hover: "scaleUp" as const,
  selected: {
    animation: "animate__animated animate__bounce",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__bounceOut",
    in: "animate__animated animate__bounceIn",
    initial: "animate__animated animate__bounceIn",
  },
} as const;