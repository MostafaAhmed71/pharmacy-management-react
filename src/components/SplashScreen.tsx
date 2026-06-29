import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pill, Stethoscope, ChevronFirst as FirstAid, Syringe } from 'lucide-react';
import { motion } from 'framer-motion';

const SPLASH_SCREEN_DURATION = 3000;
const FADE_OUT_DURATION = 500;

export const SplashScreen = () => {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        navigate('/auth');
      }, FADE_OUT_DURATION);
    }, SPLASH_SCREEN_DURATION);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white/10 backdrop-blur-lg flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100/20 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100/20 rounded-full filter blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0">
        {[Stethoscope, FirstAid, Syringe].map((Icon, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              y: [-50, 0, 0, 50],
              x: Math.sin(index * Math.PI / 2) * 100
            }}
            transition={{
              duration: 3,
              delay: index * 0.3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute"
            style={{
              left: `${20 + (index * 25)}%`,
              top: `${30 + (index * 15)}%`
            }}
          >
            <Icon size={24} className="text-blue-600/40" />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo Animation */}
        <motion.div 
          initial={{ scale: 0.5, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 1.5
          }}
          className="mb-8"
        >
          <div className="relative">
            <Pill size={120} className="text-blue-600" />
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="absolute inset-0 bg-blue-400/20 rounded-full blur-xl"
            />
          </div>
        </motion.div>

        {/* Text Animations */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl font-bold mb-4 text-gray-800"
        >
          صيدلية هيئة التدريس
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="space-y-2"
        >
          <p className="text-xl text-gray-600 font-medium">
            جامعة أسيوط - الرعاية الطبية
          </p>
          <p className="text-lg text-gray-500">
            نرعاك دائمًا بصحة وأمان
          </p>
        </motion.div>

        {/* Loading Indicator */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="h-1 bg-blue-500/20 rounded-full mt-8 max-w-md mx-auto overflow-hidden"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
            className="h-full w-1/3 bg-blue-600 rounded-full"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};