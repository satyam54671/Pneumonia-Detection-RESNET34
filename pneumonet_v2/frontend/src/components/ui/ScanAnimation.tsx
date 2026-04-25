"use client";
import { motion } from 'framer-motion';

export default function ScanAnimation() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-xl">
      <motion.div 
        className="w-full h-1 bg-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.8)]"
        initial={{ top: "-10%" }}
        animate={{ top: "110%" }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        style={{ position: 'absolute' }}
      />
      <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay" />
    </div>
  );
}
