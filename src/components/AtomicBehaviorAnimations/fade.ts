import type { Item } from "@/types/carousel";

export const fade = {
  autoplay: true,
  delay: 3000,
  hover: "scaleUp" as const,
  selected: {
    animation: "ring-4 ring-white scale-105",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0",
    in: "opacity-100",
    initial: "opacity-0",
  },
} as const;