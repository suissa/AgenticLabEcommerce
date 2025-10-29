import type { Item } from "@/types/carousel";

export const rubberBand = {
  autoplay: true,
  delay: 5000,
  hover: "liftUp" as const,
  selected: {
    animation: "animate__animated animate__rubberBand",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "animate__animated animate__backOutRight",
    in: "animate__animated animate__backInRight",
    initial: "animate__animated animate__backInRight",
  },
} as const;