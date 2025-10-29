"use client";

import { AnimatedCarousel } from "@/components/AnimatedCarousel";
import type { Item } from "@/types/carousel";
import { Customized } from "@/components/Molecules/dock.menu.lamp";

const sampleItems: Item[] = [
  { id: 1, title: "Elemento 1", content: "Primeiro item.", bgColor: "bg-indigo-500", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&crop=center" },
  { id: 2, title: "Elemento 2", content: "Segundo item.", bgColor: "bg-teal-500", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center" },
  { id: 3, title: "Elemento 3", content: "Terceiro item.", bgColor: "bg-rose-500", imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop&crop=center" },
  { id: 4, title: "Elemento 4", content: "Quarto item.", bgColor: "bg-amber-500", imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&crop=center" },
  { id: 5, title: "Elemento 5", content: "Quinto item.", bgColor: "bg-sky-500", imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop&crop=center" },
];

const EcommerceProductsCard = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0c1e2f] p-4">
      <div className="pb-16">
        
          <img src="/logo-lag2.png" className="w-full max-w-6xl mx-auto pt-16" alt="logo" />
          <img src="/product.card-logo.png" className="w-[60%] mx-auto pb-8" alt="logo" />
      </div>
      <div>
        
      <div className="relative">
        </div>
        <div className="w-full mx-auto">
          <AnimatedCarousel items={sampleItems} />
        </div>
      </div>
      
      {/* Footer */}
      <footer className="w-full mt-auto flex justify-center">
        <Customized />
      </footer>
    </div>
  );
};

export { EcommerceProductsCard };