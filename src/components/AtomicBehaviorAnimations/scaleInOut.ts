import type { Item } from "@/types/carousel";

export const scaleInOut = {
  autoplay: true,
  delay: 4000,
  hover: "shadow" as const,
  selected: {
    animation: "ring-4 ring-white",
    isSticky: false,
    onClick: (item: Item) => console.log(`Item selecionado: ${item.title}`),
  },
  transition: {
    out: "opacity-0 scale-150",
    in: "opacity-100 scale-100",
    initial: "opacity-0 scale-150",
  },
} as const;