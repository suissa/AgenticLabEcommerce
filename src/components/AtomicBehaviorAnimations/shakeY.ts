import type { Item } from "@/types/carousel";

export const shakeY = {
  autoplay: true,
  delay: 5000,
  hover: "liftUp" as const,
  selected: {
    animation: "animate__animated animate__shakeY",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__bounceOutLeft",
    in: "animate__animated animate__bounceInLeft",
    initial: "animate__animated animate__bounceInLeft",
  },
} as const;