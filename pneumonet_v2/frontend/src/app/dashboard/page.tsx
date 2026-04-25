"use client";
import UploadSection from '@/components/UploadSection';
import Sidebar from '@/components/Sidebar';
import { motion } from 'framer-motion';
import { ShieldCheck, Database, Zap, Cpu, Bell, Search, User } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex bg-slate-50 min-h-screen font-inter">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        {/* Top Header */}
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Clinical Dashboard</h1>
            <p className="text-slate-500 font-medium">Welcome back, Dr. Harrison</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-sm">
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Search patient ID..." className="bg-transparent border-none outline-none text-sm w-48" />
            </div>
            <button className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-500 hover:text-blue-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/20">
              DH
            </div>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Analyses', value: '1,482', change: '+12%', icon: <Database />, color: 'text-blue-600' },
            { label: 'Model Confidence', value: '94.2%', change: '+0.4%', icon: <ShieldCheck />, color: 'text-emerald-600' },
            { label: 'Avg Latency', value: '1.2s', change: 'Optimized', icon: <Zap />, color: 'text-amber-600' },
            { label: 'AI Core', value: 'ResNet34', change: 'v2.4', icon: <Cpu />, color: 'text-indigo-600' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 bg-slate-50 rounded-2xl ${stat.color}`}>
                  {stat.icon}
                </div>
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${stat.change.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Analysis Section */}
        <div className="space-y-8">
           <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-slate-900">Analysis Console</h2>
              <div className="flex gap-2">
                 <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">History</button>
                 <button className="px-4 py-2 bg-blue-600 rounded-xl text-xs font-bold text-white shadow-lg shadow-blue-600/20">New Analysis</button>
              </div>
           </div>
           
           <UploadSection />
        </div>
        
        {/* Footer info */}
        <div className="mt-12 p-8 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row gap-8 items-center justify-between overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] -z-0" />
           <div className="space-y-2 relative z-10">
              <h3 className="text-2xl font-black tracking-tight">Need help with interpreted results?</h3>
              <p className="text-slate-400 text-sm max-w-md leading-relaxed">Our AI models provide screening support. Always cross-reference with our clinical guidelines or consult a specialist.</p>
           </div>
           <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-sm shadow-xl relative z-10 hover:bg-blue-50 transition-colors">
              VIEW CLINICAL GUIDE
           </button>
        </div>
      </main>
    </div>
  );
}
