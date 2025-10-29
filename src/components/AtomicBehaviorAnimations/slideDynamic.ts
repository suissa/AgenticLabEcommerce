import type { Item } from "@/types/carousel";

export const slideDynamic = {
  autoplay: true,
  delay: 3000,
  hover: "liftUp" as const,
  selected: {
    animation: "ring-4 ring-white scale-105",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    next: { out: "opacity-0 -translate-x-full", in: "opacity-100 translate-x-0", initial: "opacity-0 -translate-x-full" },
    prev: { out: "opacity-0 translate-x-full", in: "opacity-100 translate-x-0", initial: "opacity-0 translate-x-full" },
  },
} as const;