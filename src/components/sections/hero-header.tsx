"use client";

import { Globe, MapPin } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Component for animating letters randomly
const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [visibleLetters, setVisibleLetters] = useState<Set<number>>(new Set());
  const letters = text.split('');
  const totalLetters = letters.length;
  const shuffledIndicesRef = useRef<number[]>([]);

  useEffect(() => {
    // Create array of indices and shuffle them for random order (only once)
    if (shuffledIndicesRef.current.length === 0) {
      const indices = Array.from({ length: totalLetters }, (_, i) => i);
      shuffledIndicesRef.current = indices.sort(() => Math.random() - 0.5);
    }
    
    // Reset visible letters
    setVisibleLetters(new Set());
    
    // Show letters one by one in random order
    const timeouts: NodeJS.Timeout[] = [];
    shuffledIndicesRef.current.forEach((index, i) => {
      const timeout = setTimeout(() => {
        setVisibleLetters(prev => new Set([...prev, index]));
      }, delay + i * 100); // 100ms delay between each letter
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [totalLetters, delay]);

  return (
    <span className="inline-block">
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={visibleLetters.has(index) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="inline-block"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
};


const HeroHeader = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Check if video is already loaded
      if (video.readyState >= 2) {
        setIsVideoReady(true);
      } else {
        const handleLoadedData = () => {
          setIsVideoReady(true);
        };
        video.addEventListener('loadeddata', handleLoadedData);
        return () => {
          video.removeEventListener('loadeddata', handleLoadedData);
        };
      }
    }
  }, []);

  return (
    <header className="relative w-full min-h-screen bg-black flex flex-col justify-center items-center overflow-hidden">
      
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-[1]"
      >
        <source src="/videos/background-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 z-[2] bg-black/30"></div>


      {/* Main Typography with Random Letter Animation */}
      <div className="relative z-20 w-full px-4 sm:px-6 md:px-8 pointer-events-none">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVideoReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-white/60 text-sm md:text-base font-medium tracking-widest uppercase">
                Digital Marketing Agency
              </span>
            </motion.div>
            <h1 className="font-display font-black text-white text-[clamp(3rem,10vw,120px)] md:text-[120px] leading-[0.9] -tracking-[0.02em] mb-6">
              {isVideoReady && <AnimatedText text="AIVEX STUDIOS" delay={400} />}
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isVideoReady ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8"
            >
              Transform your brand with data-driven digital marketing strategies that deliver real results
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVideoReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 2 }}
              className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
            >
              <a
                href="/contact"
                className="bg-white text-black py-4 px-8 rounded-full font-medium text-base transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started
              </a>
              <a
                href="/pricing"
                className="bg-white/10 text-white border border-white/20 py-4 px-8 rounded-full font-medium text-base transition-all duration-300 hover:bg-white/20 hover:border-white/30"
              >
                View Pricing
              </a>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Bottom Corner Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-10 left-0 right-0 z-20 w-full px-8 sm:px-12 pointer-events-none"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="flex justify-between items-center text-sm font-body text-muted">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span>Worldwide Service</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center gap-2"
            >
              <span>Results-Driven</span>
              <MapPin className="w-4 h-4" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default HeroHeader;