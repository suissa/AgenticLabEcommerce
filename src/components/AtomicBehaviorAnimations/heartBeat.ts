import type { Item } from "@/types/carousel";

export const heartBeat = {
  autoplay: true,
  delay: 5000,
  hover: "shadow" as const,
  selected: {
    animation: "animate__animated animate__heartBeat",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__bounceOutDown",
    in: "animate__animated animate__bounceInDown",
    initial: "animate__animated animate__bounceInDown",
  },
} as const;