import type { Item } from "@/types/carousel";

export const whirlpool = {
  autoplay: true,
  delay: 4000,
  hover: "glow" as const,
  selected: {
    animation: "ring-4 ring-white scale-105",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0 scale-0 rotate-[-180deg]",
    in: "opacity-100 scale-100 rotate-0",
    initial: "opacity-0 scale-0 rotate-[180deg]",
  },
} as const;