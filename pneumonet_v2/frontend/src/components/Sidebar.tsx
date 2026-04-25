"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Upload, History, Info, Activity, ShieldCheck, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
  { name: 'Overview', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
  { name: 'Analyze Scan', icon: <Upload size={20} />, href: '/analyze' },
  { name: 'History', icon: <History size={20} />, href: '#' },
  { name: 'Insights', icon: <ShieldCheck size={20} />, href: '#' },
  { name: 'About AI', icon: <Info size={20} />, href: '/#about' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen glass-sidebar sticky top-0 py-8 px-4 z-40">
      <div className="flex items-center gap-3 px-4 mb-12">
        <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-600/30">
          <Activity size={24} />
        </div>
        <span className="text-2xl font-black text-white tracking-tighter">PneumoNet</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
            >
              {item.icon}
              {item.name}
              {isActive && (
                <motion.div 
                  layoutId="active-pill" 
                  className="ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full" 
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4">
        <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-500 uppercase">System Status</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-500">ONLINE</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            ResNet34 v2.4 <br />
            Ready for Inference
          </p>
        </div>
      </div>
    </aside>
  );
}
