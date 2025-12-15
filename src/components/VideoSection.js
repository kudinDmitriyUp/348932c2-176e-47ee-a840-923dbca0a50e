import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VideoSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const fadeInPreset = (delay = 0, duration = 1.2) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration, ease: "easeOut" }
  });

  if (!isVisible) return null;

  if (shouldReduceMotion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 flex items-center justify-center p-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative w-full max-w-2xl mx-auto mb-8">
            <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2088&q=80"
                alt="Person in colorful shirt"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent rounded-lg"></div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Welcome to the <span className="gradient-text">Future</span>
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Experience the next generation of virtual reality and metaverse technology with UTOPIRA.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-brand-primary to-purple-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300">
              Explore Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div 
          className="relative w-full max-w-2xl mx-auto mb-8"
          {...fadeInPreset(0.2, 1)}
        >
          <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2088&q=80"
              alt="Person in colorful shirt"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent rounded-lg"></div>
        </motion.div>
        
        <motion.div className="space-y-6" {...fadeInPreset(0.4, 1)}>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            {...fadeInPreset(0.6, 1)}
          >
            Welcome to the <span className="gradient-text">Future</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-white/80 max-w-2xl mx-auto"
            {...fadeInPreset(0.8, 1)}
          >
            Experience the next generation of virtual reality and metaverse technology with UTOPIRA.
          </motion.p>
          <motion.button 
            className="px-8 py-3 bg-gradient-to-r from-brand-primary to-purple-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
            {...fadeInPreset(1, 1)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Now
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default VideoSection;