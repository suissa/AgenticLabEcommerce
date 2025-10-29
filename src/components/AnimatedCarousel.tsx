"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, TabletSmartphone, Monitor } from "lucide-react";
import { Button } from "@/components/Atoms/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Atoms/select";
import { CarouselCard } from "./CarouselCard";
import type { Item } from "@/types/carousel";
import * as animations from "@/components/AtomicBehaviorAnimations";

type AnimationKey = keyof typeof animations;

interface AnimatedCarouselProps {
  items: Item[];
  onItemSelect?: (item: Item) => void;
  initialAnimation?: AnimationKey;
}

const hoverEffects = {
  none: "",
  scaleUp: "scale-105",
  liftUp: "scale-105 -translate-y-2",
  shadow: "shadow-2xl shadow-black/50",
  glow: "shadow-[0_0_15px_5px] shadow-indigo-400/50",
};

export const AnimatedCarousel: React.FC<AnimatedCarouselProps> = ({
  items,
  onItemSelect,
  initialAnimation = "scaleInOut",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animation, setAnimation] = useState<AnimationKey>(initialAnimation);
  const [animationPhase, setAnimationPhase] = useState("in");
  const [direction, setDirection] = useState("next");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [isMobileView, setIsMobileView] = useState(false);

  const animationConfig = useMemo(() => (animations as unknown)[animation], [animation]);

  useEffect(() => {
    const handleResize = () => {
      if (isMobileView) {
        setItemsPerPage(1);
      } else if (window.innerWidth >= 1024) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileView]);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  useEffect(() => {
    if (currentIndex >= totalPages) {
      setCurrentIndex(totalPages - 1);
    }
  }, [totalPages, currentIndex]);

  const isStickyActive = selectedIndex !== null && animationConfig.selected.isSticky && itemsPerPage > 1;

  const handleNavigation = useCallback(
    (directionOrIndex: string | number) => {
      if (isStickyActive) return;

      const newDirection =
        typeof directionOrIndex === "string"
          ? directionOrIndex
          : directionOrIndex > currentIndex
          ? "next"
          : "prev";
      setDirection(newDirection);
      setAnimationPhase("out");

      setTimeout(() => {
        setAnimationPhase("initial");
        setCurrentIndex((prevIndex) => {
          if (typeof directionOrIndex === "number") return directionOrIndex;
          const newIndex = newDirection === "next" ? prevIndex + 1 : prevIndex - 1;
          if (newIndex >= totalPages) return 0;
          if (newIndex < 0) return totalPages - 1;
          return newIndex;
        });
        setTimeout(() => {
          setAnimationPhase("in");
        }, 20);
      }, 500);
    },
    [totalPages, currentIndex, isStickyActive]
  );

  useEffect(() => {
    if (isPlaying && !isHovering && animationConfig.autoplay && !isStickyActive) {
      const timer = setInterval(() => handleNavigation("next"), animationConfig.delay);
      return () => clearInterval(timer);
    }
  }, [currentIndex, isPlaying, isHovering, animationConfig, handleNavigation, isStickyActive]);

  const handleItemClick = (item: Item, index: number) => {
    if (onItemSelect) onItemSelect(item);
    else animationConfig.selected.onClick(item);
    setSelectedIndex((prev) => (prev === index ? null : index));
  };

  let currentTransitionConfig;
  if ("next" in animationConfig.transition) {
    currentTransitionConfig = animationConfig.transition[direction as keyof typeof animationConfig.transition];
  } else {
    currentTransitionConfig = animationConfig.transition;
  }

  const startIndex = currentIndex * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visibleItems = items.slice(startIndex, endIndex);

  const animationClasses =
    { in: currentTransitionConfig.in, out: currentTransitionConfig.out, initial: currentTransitionConfig.initial }[
      animationPhase
    ];

  return (
    <div className="w-[90vw] mx-auto flex flex-col space-y-6">
      {/* <div className="text-center max-w-4xl mx-auto">
         <p className="text-2xl font-semibold text-gray-300 py-8">
        <p>
          O slide é um Átomo possuindo 2 Comportamentos: sua transição e sua seleção. 
          Onde é o Contexto que que molda esses comportamentos <br />e a intenção do seu uso permanece igual. 
        </p>
        </p>
      </div> */}

      <div className="flex justify-center items-center gap-4">
        <Select value={animation} onValueChange={(value) => setAnimation(value as AnimationKey)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Selecione animação" />
          </SelectTrigger>
          <SelectContent>
            {/* Animações originais */}
            <SelectItem value="fade">Fade</SelectItem>
            <SelectItem value="slideDynamic">Slide Dinâmico</SelectItem>
            <SelectItem value="slideClassic">Slide Clássico</SelectItem>
            <SelectItem value="slideUpDown">Slide Cima/Baixo</SelectItem>
            <SelectItem value="slideDownUp">Slide Baixo/Cima</SelectItem>
            <SelectItem value="zoom">Zoom</SelectItem>
            <SelectItem value="scaleInOut">Scale In/Out</SelectItem>
            <SelectItem value="inverse">Inverse (3D)</SelectItem>
            <SelectItem value="whirlpool">Whirlpool</SelectItem>
            {/* Novas animações baseadas em Animate.css com nomes exatos das classes */}
            <SelectItem value="bounce">bounce</SelectItem>
            <SelectItem value="flash">flash</SelectItem>
            <SelectItem value="pulse">pulse</SelectItem>
            <SelectItem value="rubberBand">rubberBand</SelectItem>
            <SelectItem value="shakeX">shakeX</SelectItem>
            <SelectItem value="shakeY">shakeY</SelectItem>
            <SelectItem value="headShake">headShake</SelectItem>
            <SelectItem value="swing">swing</SelectItem>
            <SelectItem value="tada">tada</SelectItem>
            <SelectItem value="wobble">wobble</SelectItem>
            <SelectItem value="jello">jello</SelectItem>
            <SelectItem value="heartBeat">heartBeat</SelectItem>
          </SelectContent>
        </Select>
        
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileView(!isMobileView)}
          className="transition-all duration-300 hover:scale-110 h-24 w-24 !bg-transparent border-0"
          title={isMobileView ? "Modo Desktop" : "Modo Mobile"}
        >
          {isMobileView ? <Monitor className="!h-12 !w-12 text-blue-400" /> : <TabletSmartphone className="!h-12 !w-12 text-blue-400" />}
        </Button>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setHoveredIndex(null);
        }}
      >
        <div
          key={currentIndex}
          className={`w-full h-full transition-all duration-500 ease-in-out [transform-style:preserve-3d] ${animationClasses}`}
        >
          <div className={`flex gap-4 w-full h-full ${isMobileView ? 'flex-col items-center' : 'flex-row'}`}>
            {visibleItems.map((item, index) => {
              const globalIndex = startIndex + index;
              return (
                <div
                  key={item.id}
                  className={`h-full cursor-pointer ${isMobileView ? 'w-[80%] max-w-sm' : 'w-full flex-1'}`}
                  onMouseEnter={() => setHoveredIndex(globalIndex)}
                  onClick={() => handleItemClick(item, globalIndex)}
                >
                  <CarouselCard
                    item={item}
                    isSelected={selectedIndex === globalIndex}
                    isHovered={hoveredIndex === globalIndex}
                    animationConfig={animationConfig}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center space-x-2 py-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <Button
            key={index}
            variant="ghost"
            size="icon"
            className={`h-3 w-3 rounded-full p-0 ${currentIndex === index ? "bg-primary" : "bg-muted"}`}
            onClick={() => handleNavigation(index)}
          />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleNavigation("prev")}
          disabled={isStickyActive}
          className="disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-muted-foreground">
            <span>{currentIndex + 1}</span> / <span>{totalPages}</span>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            className="disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlaying && !isStickyActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => handleNavigation("next")}
          disabled={isStickyActive}
          className="disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};