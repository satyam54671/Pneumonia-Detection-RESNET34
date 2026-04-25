"use client";
import Link from 'next/link';
import { Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="nav-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="bg-blue-600 p-2 rounded-xl text-white">
              <Activity size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">PneumoNet</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/analyze" className="hover:text-blue-600 transition-colors">Analyze</Link>
            <Link href="/#about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link href="/analyze" className="btn-primary py-2 px-6">
              Get Started
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
