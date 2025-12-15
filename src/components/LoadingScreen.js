import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const fadeInPreset = (delay = 0, duration = 1.2) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration, ease: "easeOut" }
  });

  const logoVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" }
    }
  };

  const loadingBarVariants = {
    initial: { width: "0%" },
    animate: { 
      width: "100%",
      transition: { duration: 2.5, ease: "easeInOut" }
    }
  };

  if (!isVisible) return null;

  if (shouldReduceMotion) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950">
        <div className="text-center">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <svg width="60" height="60" viewBox="0 0 60 60" className="text-brand-primary">
                <path d="M30 5L45 15L45 35L30 45L15 35L15 15Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 20L30 15L40 20L40 30L30 35L20 30Z" fill="currentColor"/>
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">UTOPIRA</h1>
            <p className="text-lg text-brand-primary font-medium">New Metaverse</p>
          </div>
          
          <div className="w-64 mx-auto">
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-primary to-purple-400 rounded-full" style={{width: '100%'}}></div>
            </div>
            <p className="text-sm text-white/60 mt-4 tracking-wider">LOADING</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div className="mb-8" {...fadeInPreset(0.2)}>
          <motion.div 
            className="flex items-center justify-center mb-4"
            variants={logoVariants}
            initial="initial"
            animate="animate"
          >
            <svg width="60" height="60" viewBox="0 0 60 60" className="text-brand-primary animate-pulse-slow">
              <path d="M30 5L45 15L45 35L30 45L15 35L15 15Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2"/>
              <path d="M20 20L30 15L40 20L40 30L30 35L20 30Z" fill="currentColor"/>
            </svg>
          </motion.div>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold gradient-text mb-2"
            {...fadeInPreset(0.4)}
          >
            UTOPIRA
          </motion.h1>
          <motion.p 
            className="text-lg text-brand-primary font-medium"
            {...fadeInPreset(0.6)}
          >
            New Metaverse
          </motion.p>
        </motion.div>
        
        <motion.div className="w-64 mx-auto" {...fadeInPreset(0.8)}>
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-brand-primary to-purple-400 rounded-full"
              variants={loadingBarVariants}
              initial="initial"
              animate="animate"
            />
          </div>
          <motion.p 
            className="text-sm text-white/60 mt-4 tracking-wider"
            {...fadeInPreset(1)}
          >
            LOADING
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;