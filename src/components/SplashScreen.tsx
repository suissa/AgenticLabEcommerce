import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleEnterClick = () => {
    setIsVisible(false);
    // Salvar no localStorage que a entrada já foi feita
    localStorage.setItem('splashScreenShown', 'true');
  };

  const handleAnimationComplete = () => {
    if (!isVisible) {
      onComplete();
    }
  };

  return (
    <AnimatePresence onExitComplete={handleAnimationComplete}>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 0.8,
            transition: { 
              duration: 0.8, 
              ease: "easeInOut" 
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-img"
        >
          <div className="p-4 flex justify-center items-center w-full">
          
          <div className="w-[50%] mx-auto relative w-full max-w-[600px] h-auto group/logo cursor-pointer">

            {/* SÍMBOLO DE TRÁS */}
            <img
              src="/logo-tras-colorido5.png"
              className="block mx-auto absolute inset-0 w-auto h-auto object-contain transition-all duration-300 group-hover/logo:scale-[2] group-hover/logo:blur-[40px] group-hover/logo:brightness-[350%] group-hover/logo:opacity-[0.5]   z-0"
              alt="Símbolo de fundo"
            />

            {/* SÍMBOLO DA FRENTE (fixo) */}
            <img
              src="/logo-frente-colorido5.png"
              className="block mx-auto relative w-auto h-auto object-contain z-10 group-hover/logo:scale-[2] transition-all duration-300 group-hover/logo:filter group-hover/logo:brightness-150 group-hover/logo:translate-y-[100px] "
              alt="Símbolo principal"
            />

            <img src="/logo-texto-colorido5.png" className="block mx-auto absolute w-auto h-auto inset-0 object-contain transition-all duration-700 group-hover/logo:brightness-150 group-hover/logo:scale-[0.5] group-hover/logo:opacity-[0.2] z-0" alt="Símbolo de fundo" />
          </div>
        </div>
          {/* Botão ENTRAR */}
          <motion.button
            whileHover={{ scale: 0.5 }}
            whileTap={{ scale: 0.5 }}
            transition={{ duration: 0.3 }}
            onClick={handleEnterClick}
            className="mt-16 px-8 py-3 font-napoli-bold opacity-[0.6] bg-transparent hover:opacity-100 hover:bg-gradient-to-b from-[#97d5ff] to-[#0066cc] text-blue-800 bg-transparent text-5xl font-bold rounded-lg shadow-lg transition-colors "
          >
            ENTRAR
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}; 