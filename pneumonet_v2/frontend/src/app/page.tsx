"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import TrainingInsights from '@/components/TrainingInsights';
import { ShieldCheck, Zap, Activity, ArrowRight, Database, Cpu, BrainCircuit, Microscope, FileSearch, LineChart, Upload } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-mesh min-h-screen relative overflow-hidden">
      {/* Immersive X-Ray Background Overlay */}
      <div className="bg-xray-overlay" />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full h-20 bg-white/60 backdrop-blur-xl border-b border-white/20 z-50 px-8">
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-blue-600 p-2 rounded-xl text-white">
                <Activity size={24} />
             </div>
             <span className="text-xl font-black text-slate-900 tracking-tighter">PneumoNet</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-500">
             <Link href="/" className="text-blue-600">Home</Link>
             <Link href="/analyze" className="hover:text-blue-600 transition-colors">Analyze</Link>
             <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
             <Link href="#about" className="hover:text-blue-600 transition-colors">About</Link>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold border border-emerald-100">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                AI MODEL ACTIVE
             </div>
             <Link href="/dashboard" className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xl shadow-slate-900/20">
                GO TO DASHBOARD
             </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-40 px-4">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-7xl md:text-9xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.8] font-jakarta">
              Pneumonia <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                AI Detection.
              </span>
            </h1>
            
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Revolutionizing radiology with Deep Residual Networks. Instant diagnostic screening from chest X-rays with clinical-grade accuracy.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/analyze" className="btn-ripple medical-gradient text-white py-6 px-12 rounded-3xl font-bold text-xl shadow-2xl shadow-blue-600/30 flex items-center gap-3">
                START ANALYSIS
                <ArrowRight size={24} />
              </Link>
              <Link href="/dashboard" className="px-10 py-6 bg-white border border-slate-200 text-slate-900 font-bold rounded-3xl hover:bg-slate-50 transition-all flex items-center gap-2">
                VIEW DASHBOARD
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Training Insights Section */}
      <TrainingInsights />

      {/* "How It Works" Section */}

      <section className="max-w-7xl mx-auto px-4 py-32 relative">
        <div className="absolute top-0 right-0 -z-10 opacity-10">
           <Microscope size={400} className="text-blue-600" strokeWidth={0.5} />
        </div>
        
        <div className="text-center mb-24">
           <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Precision Workflow</h2>
           <p className="text-slate-500 font-medium">Three simple steps to AI-powered diagnostics</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            { step: '01', title: 'Upload Scan', desc: 'Securely upload high-resolution DICOM or PNG chest X-rays.', icon: <Upload size={32} /> },
            { step: '02', title: 'AI Inference', desc: 'ResNet34 processes pixel densities to detect pathology.', icon: <BrainCircuit size={32} /> },
            { step: '03', title: 'Get Report', desc: 'Receive a detailed diagnostic report with confidence scoring.', icon: <FileSearch size={32} /> }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card relative pt-16 group"
            >
              <div className="absolute top-8 left-10 text-6xl font-black text-slate-100 group-hover:text-blue-50 transition-colors -z-10">{item.step}</div>
              <div className="p-4 bg-blue-600 text-white rounded-2xl w-fit mb-6 shadow-xl shadow-blue-600/20">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* "About the Model" Section */}
      <section id="about" className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 space-y-8">
            <div className="inline-block py-2 px-4 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-full text-[10px] font-black uppercase tracking-widest">
               Deep Learning Architecture
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-none">
               Powered by <br />
               ResNet34 Neural Core.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
               Our model uses Transfer Learning to leverage deep feature extraction. By utilizing Residual Blocks, the model avoids vanishing gradients and achieves high precision in identifying opaque lung patterns typical of pneumonia.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-4">
               <div>
                  <p className="text-3xl font-black text-white tracking-tight">~90%</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Test Accuracy</p>
               </div>
               <div>
                  <p className="text-3xl font-black text-white tracking-tight">5,800+</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Training Images</p>
               </div>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-lg aspect-square glass-card bg-white/5 border-white/10 p-2">
             <div className="w-full h-full rounded-[2rem] overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-60" alt="Neural Network View" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                   <LineChart size={64} className="text-blue-500 mb-4" />
                   <h4 className="text-2xl font-black text-white mb-2">Feature Mapping</h4>
                   <p className="text-slate-400 text-sm">AI identifies edge-cases and textural variances in pulmonary tissues.</p>
                </div>
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 animate-scan" />
             </div>
          </div>
        </div>
      </section>

      {/* "Sample X-Rays" Section */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Atlas of Cases</h2>
             <p className="text-slate-500 font-medium">Compare Normal vs. Pathological X-rays</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
               <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative group">
                  <img src="/images/samples/normal_2.jpg" className="w-full h-full object-cover" alt="Normal X-ray" />
                  <div className="absolute bottom-6 left-6 px-6 py-2 bg-emerald-500 text-white rounded-full font-bold text-xs">NORMAL SCAN</div>
               </div>
               <div className="px-6">
                  <h4 className="text-xl font-bold mb-2">Healthy Lung Fields</h4>
                  <p className="text-slate-500 text-sm">Clear costophrenic angles and visible pulmonary vasculature with no consolidation.</p>
               </div>
            </div>

            <div className="space-y-6">
               <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative group">
                  <img src="/images/samples/pneumonia_2.jpg" className="w-full h-full object-cover" alt="Pneumonia X-ray" />
                  <div className="absolute bottom-6 left-6 px-6 py-2 bg-red-500 text-white rounded-full font-bold text-xs">PNEUMONIA DETECTED</div>
               </div>
               <div className="px-6">
                  <h4 className="text-xl font-bold mb-2">Bacterial Consolidation</h4>
                  <p className="text-slate-500 text-sm">Increased opacity in lower lobes and fuzzy lung borders indicating fluid buildup.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-slate-200">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-4 text-center md:text-left">
               <div className="flex items-center gap-3 justify-center md:justify-start">
                  <Activity size={24} className="text-blue-600" />
                  <span className="text-xl font-black text-slate-900 tracking-tighter">PneumoNet</span>
               </div>
               <p className="text-slate-400 text-sm max-w-xs">Leading the frontier in AI-powered radiology screening and clinical assistance.</p>
            </div>
            
            <div className="flex gap-12 text-xs font-bold text-slate-600">
               <div className="space-y-3">
                  <p className="text-slate-900 uppercase tracking-widest text-[10px]">Product</p>
                  <p><Link href="/dashboard">Dashboard</Link></p>
                  <p><Link href="/analyze">Analysis Tool</Link></p>
                  <p><Link href="#">Documentation</Link></p>
               </div>
               <div className="space-y-3">
                  <p className="text-slate-900 uppercase tracking-widest text-[10px]">Legal</p>
                  <p><Link href="#">Privacy Policy</Link></p>
                  <p><Link href="#">Terms of Use</Link></p>
                  <p><Link href="#">Disclaimer</Link></p>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
