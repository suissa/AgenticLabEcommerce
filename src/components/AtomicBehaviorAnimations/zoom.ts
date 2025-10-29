import type { Item } from "@/types/carousel";

export const zoom = {
  autoplay: true,
  delay: 3000,
  hover: "glow" as const,
  selected: {
    animation: "ring-4 ring-white scale-110",
    isSticky: true,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0 scale-90",
    in: "opacity-100 scale-100",
    initial: "opacity-0 scale-90",
  },
} as const;