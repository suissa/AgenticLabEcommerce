import type { Item } from "@/types/carousel";

export const shakeX = {
  autoplay: true,
  delay: 5000,
  hover: "scaleUp" as const,
  selected: {
    animation: "animate__animated animate__shakeX",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__backOutDown",
    in: "animate__animated animate__backInDown",
    initial: "animate__animated animate__backInDown",
  },
} as const;