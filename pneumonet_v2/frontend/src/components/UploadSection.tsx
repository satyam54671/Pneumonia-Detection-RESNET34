"use client";
import { useState, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Loader2, FileText, Activity, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import jsPDF from 'jspdf';
// @ts-ignore
import domtoimage from 'dom-to-image-more';
import CircularProgress from './ui/CircularProgress';
import ScanAnimation from './ui/ScanAnimation';

export default function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8080/predict', formData);
      setTimeout(() => {
        setResult(response.data);
        setLoading(false);
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Connection lost. Please ensure the AI Backend is running.");
      setLoading(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!reportRef.current) return;
    
    try {
      const dataUrl = await domtoimage.toPng(reportRef.current, {
        bgcolor: '#ffffff',
        width: reportRef.current.offsetWidth,
        height: reportRef.current.offsetHeight,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [reportRef.current.offsetWidth, reportRef.current.offsetHeight]
      });
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, reportRef.current.offsetWidth, reportRef.current.offsetHeight);
      pdf.save(`PneumoNet_Report_${new Date().getTime()}.pdf`);
    } catch (err) {
      console.error('Report generation failed:', err);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="upload-zone"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-10">
              {/* Left Side: Upload Area */}
              <div className="flex-[1.5]">
                <div 
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const dropped = e.dataTransfer.files[0];
                    if (dropped) {
                      setFile(dropped);
                      setPreview(URL.createObjectURL(dropped));
                    }
                  }}
                  className={`relative border-2 border-dashed rounded-[2rem] p-10 transition-all duration-500 h-[400px] flex flex-col items-center justify-center text-center group
                    ${isDragging ? 'border-blue-500 bg-blue-50/50 scale-[1.01]' : 'border-slate-200 bg-slate-50/30 hover:border-blue-400 hover:bg-slate-50'}`}
                >
                  {!preview ? (
                    <>
                      <input 
                        type="file" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        onChange={handleFileChange}
                        accept="image/*"
                      />
                      <div className="flex flex-col items-center gap-6">
                        <div className="p-6 bg-white rounded-[1.5rem] shadow-xl text-blue-600 group-hover:scale-110 transition-transform duration-500">
                          <Upload size={40} />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-slate-800">Drop Chest X-Ray Here</h3>
                          <p className="text-slate-500 text-sm max-w-xs">Upload a high-resolution scan in JPG or PNG format for AI processing.</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="relative w-full h-full p-2">
                      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl group">
                        <img 
                          src={preview} 
                          alt="Preview" 
                          className={`object-cover w-full h-full transition-all duration-700 ${loading ? 'brightness-50' : ''}`}
                        />
                        {loading && <ScanAnimation />}
                        
                        <button 
                          onClick={reset}
                          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-md text-slate-900 rounded-xl shadow-lg hover:bg-red-500 hover:text-white transition-all z-20"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Actions & Info */}
              <div className="flex-1 flex flex-col justify-between py-4">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Diagnostics</h2>
                    <p className="text-slate-500 text-sm leading-relaxed">Our ResNet34-powered neural network analyzes pixel densities to identify pathological patterns.</p>
                  </div>

                  {file && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4"
                    >
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                        <FileText size={24} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-800 truncate">{file.name}</p>
                        <p className="text-xs text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Latency</p>
                      <p className="text-lg font-bold text-slate-800">~1.2s</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Privacy</p>
                      <p className="text-lg font-bold text-slate-800">Secure</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleUpload}
                  disabled={loading || !file}
                  className="w-full btn-ripple medical-gradient text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-600/20 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3 mt-8"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={24} />
                      ANALYZING SCAN...
                    </>
                  ) : (
                    <>
                      <Activity size={24} />
                      START ANALYSIS
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3"
              >
                <AlertCircle size={20} />
                <p className="text-sm font-bold">{error}</p>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="result-zone"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="space-y-6"
          >
            <div ref={reportRef} className="glass-card relative overflow-hidden bg-white">
              {/* Background Highlight */}
              <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] -z-10 opacity-20 ${result.is_pneumonia ? 'bg-red-500' : 'bg-emerald-500'}`} />
              
              <div className="flex flex-col md:flex-row gap-12">
                {/* Image Preview */}
                <div className="w-full md:w-80 shrink-0">
                  <div className="aspect-[3/4] relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                    <img src={preview!} alt="Result" className="object-cover w-full h-full" />
                  </div>
                </div>

                {/* Data Content */}
                <div className="flex-1 space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${result.is_pneumonia ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                        {result.is_pneumonia ? <AlertCircle size={14} /> : <CheckCircle size={14} />}
                        AI Classification: {result.prediction}
                      </div>
                      <h2 className="text-5xl font-black text-slate-900 tracking-tighter">
                        {result.prediction === 'NORMAL' ? 'Lungs Normal' : 'Pathology Found'}
                      </h2>
                    </div>
                    
                    <CircularProgress 
                      percentage={result.confidence * 100} 
                      color={result.is_pneumonia ? '#EF4444' : '#10B981'} 
                    />
                  </div>

                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Activity size={18} className="text-blue-600" />
                      Clinical Interpretation
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {result.is_pneumonia 
                        ? "The AI system has identified high-density consolidation patterns consistent with pneumonia pathology. Immediate clinical correlation and radiologist review are recommended." 
                        : "The AI system has found no significant abnormalities in the pulmonary architecture. The lung fields appear clear with normal vascular markings."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(result.all_probabilities).map(([key, val]: any) => (
                      <div key={key} className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{key}</p>
                          <div className="flex items-end gap-2">
                            <p className="text-2xl font-black text-slate-800">{(val * 100).toFixed(0)}</p>
                            <p className="text-xs font-bold text-slate-400 mb-1.5">%</p>
                          </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest border-t border-slate-100">
                    Scan ID: PX-{new Date().getTime().toString().slice(-6)} • Device: ResNet34-Core
                  </div>
                </div>
              </div>

              {/* Bottom Disclaimer */}
              <div className="mt-12 p-6 bg-slate-900 rounded-[2rem] text-white flex gap-6 items-center">
                <div className="p-4 bg-white/10 rounded-2xl text-blue-400">
                  <AlertCircle size={32} />
                </div>
                <div>
                  <p className="font-bold text-sm mb-1 uppercase">Confidential Diagnostic Report</p>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    PneumoNet AI is an experimental clinical screening tool. This report is for educational purposes and must be verified by a board-certified physician.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={reset} className="btn-ripple bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2">
                <Upload size={18} />
                NEW SCAN
              </button>
              <button 
                onClick={handleDownloadReport}
                className="btn-ripple bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2"
              >
                <Download size={18} />
                DOWNLOAD REPORT (PDF)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
