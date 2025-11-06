import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Loader: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await controls.start({
        scaleY: [0, 1, 1],
        opacity: 1,
        transition: { duration: 0.6 }
      });
      
      await controls.start({
        scaleY: [1, 1, 0],
        originY: 1,
        transition: { duration: 0.6, delay: 0.8 }
      });
    };
    
    sequence();
  }, [controls]);

  return (
    <div className="fixed inset-0 bg-dark-950 flex flex-col items-center justify-center z-50">
      <div className="relative h-24 w-24 mb-12">
        <motion.div
          className="absolute top-0 left-0 h-6 w-full bg-primary"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        <motion.div
          className="absolute top-8 left-0 h-16 w-2/3 bg-secondary"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
        />
        
        <motion.div
          className="absolute top-8 right-0 h-16 w-1/4 bg-accent"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 0.4 }}
        />
      </div>
      
      <motion.div 
        className="text-2xl font-display font-bold text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Juan Latorre
      </motion.div>
      
      <motion.div
        className="w-48 h-1 bg-dark-800 mt-8 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <motion.div 
          className="absolute top-0 left-0 h-full w-full bg-primary"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ 
            repeat: Infinity,
            repeatType: "loop",
            duration: 1.5,
            ease: "easeInOut",
            delay: 0.7
          }}
        />
      </motion.div>
      
      <motion.div
        className="fixed inset-0 bg-dark-950 z-50"
        initial={{ opacity: 1 }}
        animate={controls}
      />
    </div>
  );
};

export default Loader;