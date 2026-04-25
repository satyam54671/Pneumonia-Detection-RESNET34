"use client";
import { motion } from 'framer-motion';
import { Cpu, Database, Binary, LineChart, CheckCircle2, Search } from 'lucide-react';

export default function TrainingInsights() {
  const trainingSteps = [
    {
      title: "Data Preparation",
      desc: "5,856 X-ray images were curated, normalized, and augmented with rotation and zoom to ensure model robustness.",
      icon: <Database className="text-blue-500" />
    },
    {
      title: "Feature Extraction",
      desc: "ResNet34 pre-trained layers identify basic geometric shapes, while deeper layers detect complex pathological textures.",
      icon: <Binary className="text-emerald-500" />
    },
    {
      title: "Optimization",
      desc: "Used Adam optimizer with the OneCycle policy to find the optimal learning rate and converge faster.",
      icon: <LineChart className="text-amber-500" />
    }
  ];

  return (
    <section className="py-32 px-4 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/30 blur-[120px] -z-10 rounded-full" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          {/* Left: Explainer */}
          <div className="flex-1 space-y-12">
            <div className="space-y-4">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
                How We Train <br />
                The Neural Core.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                PneumoNet isn't just a simple classifier. It's a fine-tuned ResNet34 architecture trained specifically to recognize the subtle nuances of pulmonary fluid and tissue consolidation.
              </p>
            </div>

            <div className="space-y-8">
              {trainingSteps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="p-4 bg-slate-50 rounded-2xl h-fit">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Training Visualization */}
          <div className="flex-1 w-full space-y-8">
            <div className="glass-card !p-2 overflow-hidden bg-slate-900 border-slate-800">
               <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                     <span className="text-[10px] font-black text-white uppercase tracking-widest">Training Snapshot: Epoch 8/10</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">LOSS: 0.042</span>
               </div>
               
               <div className="grid grid-cols-2 gap-2 p-2">
                  {[
                    { img: "/images/samples/normal_1.jpg", label: "Normal (Input)", status: "Validated" },
                    { img: "/images/samples/pneumonia_1.jpg", label: "Pneumonia (Input)", status: "Validated" },
                    { img: "/images/samples/normal_2.jpg", label: "Normal (Reference)", status: "Attention On" },
                    { img: "/images/samples/pneumonia_2.jpg", label: "Pathology (Training)", status: "Heatmap" }
                  ].map((item, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                       <img src={item.img} className="object-cover w-full h-full opacity-60 group-hover:opacity-80 transition-opacity" alt={item.label} />
                       <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
                       {i === 3 && <div className="absolute inset-0 bg-gradient-to-t from-red-500/40 to-transparent" />}
                       
                       <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                          <span className="text-[8px] font-bold text-white bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">{item.label}</span>
                          <span className="text-[8px] font-black text-emerald-400 bg-emerald-950/40 backdrop-blur-md px-2 py-1 rounded-md">{item.status}</span>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="p-8 bg-blue-600 rounded-[2.5rem] text-white space-y-6 shadow-2xl shadow-blue-600/30">
               <div className="flex items-center gap-4">
                  <Cpu size={32} />
                  <h4 className="text-2xl font-black tracking-tight">Technical Basis</h4>
               </div>
               <p className="text-blue-100 text-sm leading-relaxed">
                  The model was trained using <strong>Supervised Learning</strong>. Each image in the training set was labeled by a medical expert. The CNN identifies "Opacity Regions" by calculating gradients of intensity across the lung parenchyma.
               </p>
               <ul className="grid grid-cols-2 gap-4">
                  <li className="flex items-center gap-2 text-xs font-bold"><CheckCircle2 size={14} /> Global Average Pooling</li>
                  <li className="flex items-center gap-2 text-xs font-bold"><CheckCircle2 size={14} /> Batch Normalization</li>
                  <li className="flex items-center gap-2 text-xs font-bold"><CheckCircle2 size={14} /> Dropout (0.5)</li>
                  <li className="flex items-center gap-2 text-xs font-bold"><CheckCircle2 size={14} /> Label Smoothing</li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
