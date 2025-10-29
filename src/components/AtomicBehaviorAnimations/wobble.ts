import type { Item } from "@/types/carousel";

export const wobble = {
  autoplay: true,
  delay: 5000,
  hover: "liftUp" as const,
  selected: {
    animation: "animate__animated animate__wobble",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__bounceOutUp",
    in: "animate__animated animate__bounceInUp",
    initial: "animate__animated animate__bounceInUp",
  },
} as const;