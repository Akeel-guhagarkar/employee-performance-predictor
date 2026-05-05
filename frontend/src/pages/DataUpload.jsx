import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, FileText, CheckCircle2, XCircle, 
  Download, AlertCircle, ChevronRight, Loader2
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import axios from 'axios';

const DataUpload = () => {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadState, setUploadState] = useState('idle'); // idle | uploading | success | error
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.name.endsWith('.csv')) {
      handleFile(dropped);
    } else {
      setErrorMsg('Only CSV files are accepted.');
      setUploadState('error');
    }
  };

  const handleFile = (f) => {
    setFile(f);
    setUploadState('idle');
    setErrorMsg('');
    // Parse first 5 rows for preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n').slice(0, 6);
      const headers = lines[0].split(',');
      const rows = lines.slice(1, 6).map(l => l.split(','));
      setPreview({ headers, rows });
    };
    reader.readAsText(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploadState('uploading');
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('file', file);

    try {
      await axios.post('http://localhost:8000/upload-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          setUploadProgress(Math.round((e.loaded * 100) / e.total));
        },
      });
      setUploadState('success');
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Upload failed. Please try again.');
      setUploadState('error');
    }
  };

  const handleExport = () => {
    window.open('http://localhost:8000/export-csv', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12 pb-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-cyan-500 rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-500 opacity-80">Dataset Management Hub</span>
          </div>
          <h1 className="text-4xl font-black text-[var(--text-main)] tracking-tight mb-2">Data Hub</h1>
          <p className="text-slate-400 text-sm font-medium max-w-lg leading-relaxed">
            Direct interface for uploading and managing organizational datasets. Sync your data with the predictive engine.
          </p>
        </div>
        <button onClick={handleExport} className="glass-button bg-slate-900 border-slate-800 hover:bg-slate-800">
          <Download size={16} className="text-cyan-400" /> Export Current Data
        </button>
      </div>

      {/* Drag & Drop Zone */}
      <GlassCard className="!p-0 overflow-hidden border-slate-800 bg-slate-900/40">
        <div className="p-8 border-b border-slate-800 flex items-center gap-4 bg-slate-900/60">
           <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
              <UploadCloud size={20} />
           </div>
           <div>
              <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-widest">Dataset Synchronization</h3>
              <p className="text-[10px] text-slate-500 font-bold mt-0.5">Upload .csv training datasets</p>
           </div>
        </div>
        
        <div className="p-12">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            className={`relative flex flex-col items-center justify-center gap-8 p-20 rounded-[2rem] border-2 border-dashed cursor-pointer transition-all duration-500 ${
              dragOver 
                ? 'border-cyan-500 bg-cyan-500/5 scale-[1.01] shadow-[0_0_50px_rgba(6,182,212,0.1)]' 
                : 'border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/50'
            }`}
          >
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <motion.div
              animate={dragOver ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              className={`w-20 h-20 rounded-2xl flex items-center justify-center ${dragOver ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500'}`}
            >
              <UploadCloud size={32} />
            </motion.div>

            <div className="text-center">
              <p className="text-xl font-bold text-white tracking-tight mb-2">
                {dragOver ? 'Release to Upload' : 'Upload CSV Dataset'}
              </p>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Drag and drop your file or click to browse</p>
            </div>

            {file && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-[#020617] border border-accent-indigo/30 shadow-lg shadow-accent-indigo/10"
              >
                <FileText className="w-6 h-6 text-accent-indigo" />
                <div className="flex flex-col">
                  <span className="text-xs font-black text-main uppercase tracking-widest">{file.name}</span>
                  <span className="text-[9px] text-muted font-black uppercase tracking-widest mt-1">{(file.size / 1024).toFixed(1)} KB Matrix</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Upload Progress */}
          <AnimatePresence>
            {uploadState === 'uploading' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-12 space-y-4">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-accent-cyan animate-spin" />
                    <span className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">Neural Weights recalibrating...</span>
                  </div>
                  <span className="text-xl font-black text-accent-cyan font-mono">{uploadProgress}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="h-full bg-gradient-to-r from-accent-cyan to-accent-indigo rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]"
                  />
                </div>
              </motion.div>
            )}

            {uploadState === 'success' && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-12 p-8 rounded-[2rem] bg-accent-cyan/5 border border-accent-cyan/20 flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                   <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-main uppercase tracking-widest">Neural Sync Complete</p>
                  <p className="text-[10px] text-muted font-bold mt-1">Dataset integrated. Predictive models have been auto-tuned to the new vector space.</p>
                </div>
              </motion.div>
            )}

            {uploadState === 'error' && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-12 p-8 rounded-[2rem] bg-accent-rose/5 border border-accent-rose/20 flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-accent-rose/10 flex items-center justify-center text-accent-rose">
                   <XCircle size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-main uppercase tracking-widest">Ingestion Interrupted</p>
                  <p className="text-[10px] text-accent-rose font-bold mt-1 opacity-80">{errorMsg}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {file && uploadState !== 'success' && (
            <div className="mt-12 flex gap-6">
              <button 
                onClick={handleUpload} 
                disabled={uploadState === 'uploading'} 
                className="neural-button flex-1 justify-center disabled:opacity-50"
              >
                {uploadState === 'uploading' ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
                {uploadState === 'uploading' ? 'Recalibrating Neural Network...' : 'Initialize Data Ingestion & Training'}
              </button>
              <button 
                onClick={() => { setFile(null); setPreview(null); setUploadState('idle'); }} 
                className="glass-button"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </GlassCard>

      {/* CSV Preview */}
      <AnimatePresence>
        {preview && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard className="!p-0 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex items-center gap-4 bg-slate-900/40">
                 <div className="w-10 h-10 rounded-xl bg-accent-indigo/10 flex items-center justify-center text-accent-indigo">
                    <FileText size={20} />
                 </div>
                 <h3 className="text-sm font-black text-main uppercase tracking-widest">Vector Preview</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="bg-white/[0.02] border-b border-white/5">
                      {preview.headers.map((h, i) => (
                        <th key={i} className="px-6 py-5 text-left text-muted font-black uppercase tracking-[0.2em] whitespace-nowrap">{h.trim()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.03]">
                    {preview.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-white/[0.01] transition-colors font-mono">
                        {row.map((cell, j) => (
                          <td key={j} className="px-6 py-4 text-secondary whitespace-nowrap">{cell?.trim()}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Required Format Info */}
      <GlassCard className="!p-10">
        <div className="flex items-center gap-4 mb-8">
           <AlertCircle className="text-accent-indigo" size={24} />
           <h3 className="text-sm font-black text-main uppercase tracking-widest">Required Neural Schema</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {['Employee_ID','Name','Department','Job_Level','Gender','Age',
            'Tenure_Years','Projects_Completed','Average_Monthly_Hours',
            'Satisfaction_Level','Last_Evaluation','Salary_Level',
            'Promotion_Last_5Years','Work_Accidents'].map(col => (
            <div key={col} className="px-4 py-3 rounded-xl bg-[#020617] border border-white/5 text-[9px] font-black uppercase tracking-widest text-accent-indigo text-center">
              {col}
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default DataUpload;
