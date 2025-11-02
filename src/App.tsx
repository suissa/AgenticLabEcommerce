import { Toaster } from "@/components/Atoms/toaster";
import { Toaster as Sonner } from "@/components/Atoms/sonner";
import { TooltipProvider } from "@/components/Atoms/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import { Dashboard } from "@/components/Dashboard";
import { VoiceCloning } from "@/components/Organisms/VoiceCloning";
import { Responses } from "@/components/Organisms/Responses";
import { Attendants } from "@/components/Organisms/Attendants";
import { Sentiments } from "@/components/Organisms/Sentiments";
import { SplashScreen } from "@/components/SplashScreen";
import { EcommerceProductsCard } from "@/components/Organisms/ecommerce.products.card";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(false);
  const [splashComplete, setSplashComplete] = useState(false);

  useEffect(() => {
    // Verificar se o splash screen já foi mostrado
    const splashShown = localStorage.getItem('splashScreenShown');
    if (!splashShown) {
      setShowSplash(true);
    } else {
      setSplashComplete(true);
    }
  }, []);

  const handleSplashComplete = () => {
    setSplashComplete(true);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {showSplash && !splashComplete && (
            <SplashScreen onComplete={handleSplashComplete} />
          )}
          {splashComplete && (
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/product.card" element={<EcommerceProductsCard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/voice-cloning" element={<VoiceCloning />} />
              <Route path="/responses" element={<Responses />} />
              <Route path="/attendants" element={<Attendants />} />
              <Route path="/sentiments" element={<Sentiments />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
