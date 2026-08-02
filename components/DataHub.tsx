import React, { useState, useCallback } from 'react';
import { UploadCloud, File, FileText, CheckCircle, AlertTriangle, Loader2, Database, BrainCircuit, Activity } from 'lucide-react';
import { analyzeProjectData } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'done' | 'error';
  contentPreview?: string;
}

interface AnalysisData {
  metrics: { label: string; value: number; unit: string }[];
  risks: { category: string; description: string; impact: string }[];
  insights: string[];
  chartData: { name: string; planned: number; actual: number }[];
}

const DataHub: React.FC = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const handleFiles = async (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);
    
    const newUploads = await Promise.all(fileArray.map(async (f) => {
      let preview = '';
      if (f.type.includes('text') || f.name.endsWith('.csv') || f.name.endsWith('.json')) {
         try {
           preview = await f.text();
           preview = preview.substring(0, 1000);
         } catch(e) {}
      }
      return {
        id: Math.random().toString(36).substring(7),
        name: f.name,
        size: f.size,
        type: f.type,
        status: 'done' as const,
        contentPreview: preview
      };
    }));

    setFiles((prev) => [...prev, ...newUploads]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const runAnalysis = async () => {
    if (files.length === 0) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const resultStr = await analyzeProjectData(files.map(f => ({
      name: f.name,
      size: f.size,
      type: f.type,
      preview: f.contentPreview
    })));

    try {
      const parsed = JSON.parse(resultStr);
      setAnalysisResult(parsed);
    } catch (e) {
      console.error("Failed to parse analysis result", e);
    }

    setIsAnalyzing(false);
  };

  const getFileIcon = (name: string) => {
    if (name.endsWith('.xer') || name.endsWith('.mpp')) return <Activity className="w-5 h-5 text-blue-500" />;
    if (name.endsWith('.rvt') || name.endsWith('.ifc') || name.endsWith('.nwd')) return <Database className="w-5 h-5 text-indigo-500" />;
    if (name.endsWith('.pdf') || name.endsWith('.docx')) return <FileText className="w-5 h-5 text-rose-500" />;
    return <File className="w-5 h-5 text-slate-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Project Data Integration Hub
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload BIM models, schedules (P6/MS Project), contracts, and insurance provisions. AI will analyze and synthesize the data.
          </p>
        </div>
        <button
          onClick={runAnalysis}
          disabled={files.length === 0 || isAnalyzing}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
        >
          {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
          Run AI Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Upload Section */}
        <div className="lg:col-span-1 space-y-4">
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              isDragging 
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' 
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <input
              type="file"
              multiple
              id="file-upload"
              className="hidden"
              onChange={onFileSelect}
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mb-4">
                <UploadCloud className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">Click to upload or drag & drop</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Supports .xer, .mpp, .ifc, .rvt, .pdf, .docx, .csv
              </span>
            </label>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Uploaded Documents ({files.length})</h3>
            {files.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-4">No files uploaded yet.</p>
            ) : (
              <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {files.map(f => (
                  <li key={f.id} className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-sm border border-slate-100 dark:border-slate-700/50">
                    {getFileIcon(f.name)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white truncate">{f.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{(f.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    {f.status === 'done' && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Analysis Results Section */}
        <div className="lg:col-span-2 space-y-6">
          {!analysisResult && !isAnalyzing && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center">
               <BrainCircuit className="w-16 h-16 text-slate-200 dark:text-slate-700 mb-4" />
               <h3 className="text-lg font-medium text-slate-900 dark:text-white">Awaiting Data Integration</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mt-2">
                 Upload your project files and run the AI analysis to automatically extract insights, visualize schedule vs actual performance, and identify compliance gaps.
               </p>
            </div>
          )}

          {isAnalyzing && (
             <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                <div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white">Integrating & Analyzing...</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Cross-referencing 3D models with schedule and contracts.</p>
                </div>
             </div>
          )}

          {analysisResult && !isAnalyzing && (
            <div className="space-y-6">
               {/* Metrics Grid */}
               <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                 {analysisResult.metrics?.map((m, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{m.label}</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                         {m.unit === '$' ? '$' : ''}{m.value.toLocaleString()} {m.unit !== '$' ? m.unit : ''}
                      </p>
                    </div>
                 ))}
               </div>

               {/* Chart & Insights */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 
                 <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                   <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Phase Performance (Planned vs Actual)</h3>
                   <div className="h-64">
                     <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={analysisResult.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                         <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                         <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                         <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                         <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                         <Bar dataKey="planned" name="Planned %" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                         <Bar dataKey="actual" name="Actual %" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                       </BarChart>
                     </ResponsiveContainer>
                   </div>
                 </div>

                 <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Key AI Insights</h3>
                      <ul className="space-y-2">
                        {analysisResult.insights?.map((insight, i) => (
                           <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                             <span className="text-indigo-500 mt-0.5">•</span>
                             {insight}
                           </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Identified Risks & Gaps</h3>
                      <div className="space-y-3">
                        {analysisResult.risks?.map((risk, i) => (
                           <div key={i} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/20">
                             <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                             <div>
                               <p className="text-sm font-medium text-slate-900 dark:text-white">{risk.category} Risk</p>
                               <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{risk.description}</p>
                             </div>
                           </div>
                        ))}
                      </div>
                    </div>
                 </div>

               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataHub;
