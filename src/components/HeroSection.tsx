import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HeroSection: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // GSAP-like animations when component mounts
  useEffect(() => {
    const titles = document.querySelectorAll('.animate-title');
    
    titles.forEach((title, index) => {
      const element = title as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, 500 + index * 200);
    });
  }, []);

  return (
    <motion.section 
      ref={targetRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background Elements */}
      <motion.div 
        className="absolute inset-0 bg-gradient-radial from-dark-900/30 to-dark-950 z-0"
        style={{ y, opacity }}
      />
      
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-full h-full">
          <motion.div 
            className="absolute top-[10%] left-[10%] w-32 h-32 rounded-full bg-primary/5 blur-3xl"
            animate={{ 
              x: [0, 20, 0],
              y: [0, 30, 0], 
            }}
            transition={{ 
              repeat: Infinity,
              repeatType: "reverse",
              duration: 10,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-[20%] right-[15%] w-48 h-48 rounded-full bg-secondary/5 blur-3xl"
            animate={{ 
              x: [0, -30, 0],
              y: [0, 20, 0], 
            }}
            transition={{ 
              repeat: Infinity,
              repeatType: "reverse",
              duration: 15,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-[40%] right-[5%] w-40 h-40 rounded-full bg-accent/5 blur-3xl"
            animate={{ 
              x: [0, -20, 0],
              y: [0, -30, 0], 
            }}
            transition={{ 
              repeat: Infinity,
              repeatType: "reverse",
              duration: 12,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div 
          className="mb-4 animate-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-sm font-medium mb-4">
            Developer & Designer
          </span>
        </motion.div>
        
        <h1 className="hero-title mb-6 leading-none">
          <div className="animate-title">Creating</div>
          <div className="animate-title">
            <span className="gradient-text">Digital Experiences</span>
          </div>
          <div className="animate-title">That Stand Out</div>
        </h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 animate-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Crafting innovative web solutions with cutting-edge technologies and stunning designs
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <a href="#projects" className="button-primary">
            <span>View My Work</span>
          </a>
          <a href="#about" className="px-6 py-3 text-white/80 hover:text-white transition-colors duration-300 flex items-center">
            Learn More <ChevronDown className="ml-2" size={16} />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            repeat: Infinity,
            repeatType: "loop",
            duration: 1.5,
            ease: "easeInOut"
          }}
        >
          <motion.div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;