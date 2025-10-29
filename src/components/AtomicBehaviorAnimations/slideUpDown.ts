import type { Item } from "@/types/carousel";

export const slideUpDown = {
  autoplay: true,
  delay: 3500,
  hover: "scaleUp" as const,
  selected: {
    animation: "ring-4 ring-white scale-105",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0 -translate-y-full",
    in: "opacity-100 translate-y-0",
    initial: "opacity-0 -translate-y-full",
  },
} as const;