import type { Item } from "@/types/carousel";

export const swing = {
  autoplay: true,
  delay: 5000,
  hover: "shadow" as const,
  selected: {
    animation: "animate__animated animate__swing",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__bounceOutRight",
    in: "animate__animated animate__bounceInRight",
    initial: "animate__animated animate__bounceInRight",
  },
} as const;