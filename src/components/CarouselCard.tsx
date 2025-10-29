"use client";

import React from "react";
import { Card, CardContent } from "@/components/Atoms/card";
import type { Item } from "@/types/carousel";

interface CarouselCardProps {
  item: Item;
  isSelected: boolean;
  isHovered: boolean;
  animationConfig: unknown;
}

const hoverEffects = {
  none: "",
  scaleUp: "scale-105",
  liftUp: "scale-105 -translate-y-2",
  shadow: "shadow-2xl shadow-black/50",
  glow: "shadow-[0_0_15px_5px] shadow-indigo-400/50",
};

export const CarouselCard: React.FC<CarouselCardProps> = ({
  item,
  isSelected,
  isHovered,
  animationConfig,
}) => {
  const hoverClasses = isHovered && typeof animationConfig === "object" && animationConfig !== null && "hover" in animationConfig
    ? hoverEffects[(animationConfig as { hover?: keyof typeof hoverEffects }).hover ?? "none"] ?? ""
    : "";
  const selectedClasses = isSelected
    ? (animationConfig as { selected?: { animation?: string } })?.selected?.animation || ""
    : "";

  return (
    <Card
      className={`w-full h-64 flex flex-col justify-center items-center p-6 text-center text-white 
        transition-all duration-300 ease-in-out relative overflow-hidden 
        ${hoverClasses} ${selectedClasses} ${item.bgColor}`}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <CardContent className="p-0 h-full flex flex-col justify-center items-center z-10 relative">
        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
        <p className="text-base">{item.content}</p>
      </CardContent>
    </Card>
  );
};