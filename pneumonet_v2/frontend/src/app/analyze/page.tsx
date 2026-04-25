"use client";
import UploadSection from '@/components/UploadSection';
import { motion } from 'framer-motion';

export default function AnalyzePage() {
  return (
    <div className="pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight font-jakarta">
            AI Diagnostic Console
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Upload a chest X-ray image to begin the automated screening process. 
            Results are typically generated in under 2 seconds.
          </p>
        </motion.div>

        <UploadSection />
      </div>
    </div>
  );
}
