import type { Item } from "@/types/carousel";

export const inverse = {
  autoplay: false,
  delay: 3000,
  hover: "scaleUp" as const,
  selected: {
    animation: "ring-4 ring-white scale-105",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0 scale-50 blur-lg -translate-z-[300px]",
    in: "opacity-100 scale-100 blur-0 translate-z-0",
    initial: "opacity-0 scale-50 blur-lg -translate-z-[300px]",
  },
} as const;