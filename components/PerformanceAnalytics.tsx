import React, { useState } from 'react';
import { MOCK_COST_ITEMS, MOCK_SCHEDULE_TASKS, MOCK_RISKS } from '../constants';
import { Project } from '../types';
import { analyzePerformanceIndexes } from '../services/geminiService';
import { TrendingUp, Activity, AlertTriangle, Lightbulb, Loader2, Info, Edit2, Save, X } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface PerformanceAnalyticsProps {
  currency?: { code: string; symbol: string; name: string; region: string };
  project: Project;
  setProject: React.Dispatch<React.SetStateAction<Project>>;
}

interface AIAnalysisResult {
  aiCpi: number;
  aiSpi: number;
  discrepancyExplanation: string;
  keyDrivers: string[];
  recommendations: string[];
}

const PerformanceAnalytics: React.FC<PerformanceAnalyticsProps> = ({ 
  currency = { code: 'USD', symbol: '$', name: 'US Dollar', region: 'Americas' },
  project,
  setProject
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<{ cpi: number; spi: number }>({ cpi: project.cpi, spi: project.spi });

  const handleEdit = () => {
    setEditForm({ cpi: project.cpi, spi: project.spi });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProject({ ...project, cpi: editForm.cpi, spi: editForm.spi });
    setIsEditing(false);
  };

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const resultStr = await analyzePerformanceIndexes(project, MOCK_COST_ITEMS, MOCK_SCHEDULE_TASKS, MOCK_RISKS);
      const parsed = JSON.parse(resultStr);
      setAnalysis(parsed);
    } catch (error) {
      console.error("Analysis parsing failed", error);
    }
    setIsAnalyzing(false);
  };

  const getStatusColor = (index: number) => {
    if (index >= 1) return 'text-emerald-500';
    if (index >= 0.9) return 'text-amber-500';
    return 'text-rose-500';
  };

  const radarData = analysis ? [
    { subject: 'Cost Efficiency (CPI)', userPerceived: project.cpi * 100, aiAnalysed: analysis.aiCpi * 100, fullMark: 150 },
    { subject: 'Schedule Efficiency (SPI)', userPerceived: project.spi * 100, aiAnalysed: analysis.aiSpi * 100, fullMark: 150 },
    { subject: 'Risk Health', userPerceived: 85, aiAnalysed: (analysis.aiCpi + analysis.aiSpi) / 2 * 100, fullMark: 150 },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Performance Analytics (CPI / SPI)
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Deep dive into Earned Value Management (EVM) metrics. Compare reported top-level indexes with AI-calculated true performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* User Perceived Dashboard */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col h-full relative group">
          <button onClick={handleEdit} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
             <Edit2 className="w-4 h-4" />
          </button>
          
          {isEditing && (
              <div className="absolute inset-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="w-full max-w-sm space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                          <h4 className="font-semibold text-slate-900 dark:text-white">Edit User Perceived Indexes</h4>
                          <button onClick={() => setIsEditing(false)} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"><X className="w-4 h-4"/></button>
                      </div>
                      <div>
                          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">CPI (Cost Performance Index)</label>
                          <input type="number" step="0.01" value={editForm.cpi} onChange={e => setEditForm({...editForm, cpi: parseFloat(e.target.value)})} className="w-full border border-slate-300 dark:border-slate-600 rounded p-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div>
                          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">SPI (Schedule Performance Index)</label>
                          <input type="number" step="0.01" value={editForm.spi} onChange={e => setEditForm({...editForm, spi: parseFloat(e.target.value)})} className="w-full border border-slate-300 dark:border-slate-600 rounded p-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <button onClick={handleSave} className="w-full bg-indigo-600 text-white py-2.5 rounded hover:bg-indigo-700 flex justify-center items-center gap-2 font-medium transition-colors mt-4">
                          <Save className="w-4 h-4"/> Update Indexes
                      </button>
                  </div>
              </div>
          )}

          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <Activity className="w-5 h-5 text-slate-600 dark:text-slate-400" />
             </div>
             <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">User Perceived Indexes</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Based on raw Earned Value calculations (EV/AC and EV/PV)</p>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-800/20">
               <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Cost Performance Index (CPI)</p>
                 <span className="text-xs text-slate-400 group relative cursor-help">
                   <Info className="w-4 h-4" />
                   <div className="absolute top-6 right-0 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                     Ratio of Earned Value to Actual Cost. &gt; 1 means under budget.
                   </div>
                 </span>
               </div>
               <div className={`text-4xl font-bold ${getStatusColor(project.cpi)}`}>
                 {project.cpi.toFixed(2)}
               </div>
               <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                 {project.cpi >= 1 ? 'Project is operating under budget.' : 'Project is operating over budget.'}
               </p>
            </div>

            <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-800/20">
               <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Schedule Performance Index (SPI)</p>
                 <span className="text-xs text-slate-400 group relative cursor-help">
                   <Info className="w-4 h-4" />
                   <div className="absolute top-6 right-0 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                     Ratio of Earned Value to Planned Value. &gt; 1 means ahead of schedule.
                   </div>
                 </span>
               </div>
               <div className={`text-4xl font-bold ${getStatusColor(project.spi)}`}>
                 {project.spi.toFixed(2)}
               </div>
               <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                 {project.spi >= 1 ? 'Project is progressing ahead of schedule.' : 'Project is progressing behind schedule.'}
               </p>
            </div>
          </div>
        </div>

        {/* AI Analysed Dashboard */}
        <div className="bg-indigo-50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-800/30 p-6 flex flex-col h-full relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                <Lightbulb className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
             </div>
             <div className="flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-white">AI-Analysed True Indexes</h3>
                <p className="text-xs text-indigo-600/70 dark:text-indigo-400/70">Factoring underlying negative float, variances, and top risks</p>
             </div>
             {!analysis && (
               <button 
                 onClick={handleAIAnalysis}
                 disabled={isAnalyzing}
                 className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
               >
                 {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <TrendingUp className="w-4 h-4" />}
                 Run Deep Analysis
               </button>
             )}
          </div>

          {!analysis && !isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
              <Activity className="w-12 h-12 text-indigo-200 dark:text-indigo-900/50 mb-3" />
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm">
                Top-level indexes often mask underlying issues. Run the AI analysis to uncover the true trajectory based on actual task floats, cost item variances, and unresolved risks.
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 space-y-4">
               <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
               <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">Cross-referencing schedule float, cost forecasts, and risk registers...</p>
            </div>
          )}

          {analysis && (
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="bg-white/60 dark:bg-slate-900/40 rounded-xl p-4 border border-indigo-100/50 dark:border-indigo-800/20 backdrop-blur-sm">
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">AI-Calculated CPI</p>
                 <div className={`text-4xl font-bold ${getStatusColor(analysis.aiCpi)}`}>
                   {analysis.aiCpi.toFixed(2)}
                 </div>
                 <div className="mt-2 text-xs font-medium flex items-center gap-1">
                   {analysis.aiCpi < project.cpi ? (
                     <span className="text-rose-500 flex items-center">↓ {(project.cpi - analysis.aiCpi).toFixed(2)} vs Perceived</span>
                   ) : (
                     <span className="text-emerald-500 flex items-center">↑ {(analysis.aiCpi - project.cpi).toFixed(2)} vs Perceived</span>
                   )}
                 </div>
              </div>

              <div className="bg-white/60 dark:bg-slate-900/40 rounded-xl p-4 border border-indigo-100/50 dark:border-indigo-800/20 backdrop-blur-sm">
                 <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">AI-Calculated SPI</p>
                 <div className={`text-4xl font-bold ${getStatusColor(analysis.aiSpi)}`}>
                   {analysis.aiSpi.toFixed(2)}
                 </div>
                 <div className="mt-2 text-xs font-medium flex items-center gap-1">
                   {analysis.aiSpi < project.spi ? (
                     <span className="text-rose-500 flex items-center">↓ {(project.spi - analysis.aiSpi).toFixed(2)} vs Perceived</span>
                   ) : (
                     <span className="text-emerald-500 flex items-center">↑ {(analysis.aiSpi - project.spi).toFixed(2)} vs Perceived</span>
                   )}
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
           
           {/* Radar Chart Comparison */}
           <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col items-center">
             <h3 className="font-semibold text-slate-900 dark:text-white w-full text-left mb-4">Dichotomy Visualization</h3>
             <div className="w-full h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                   <PolarGrid stroke="#334155" strokeOpacity={0.2} />
                   <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                   <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                   <Radar name="User Perceived" dataKey="userPerceived" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} />
                   <Radar name="AI Analysed" dataKey="aiAnalysed" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.5} />
                   <Legend wrapperStyle={{ fontSize: 12, paddingTop: '10px' }} />
                   <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'var(--tw-colors-slate-800)', color: 'white' }} />
                 </RadarChart>
               </ResponsiveContainer>
             </div>
           </div>

           {/* Insights & Explanation */}
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                 <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                   <AlertTriangle className="w-4 h-4 text-amber-500" />
                   Discrepancy Explanation
                 </h3>
                 <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                   {analysis.discrepancyExplanation}
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                   <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Key Hidden Drivers</h3>
                   <ul className="space-y-3">
                     {analysis.keyDrivers.map((driver, idx) => (
                       <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                         <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                         {driver}
                       </li>
                     ))}
                   </ul>
                </div>
                
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                   <h3 className="font-semibold text-slate-900 dark:text-white mb-4">AI Recommendations</h3>
                   <ul className="space-y-3">
                     {analysis.recommendations.map((rec, idx) => (
                       <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                         <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                         {rec}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>
           </div>

        </div>
      )}

    </div>
  );
};

export default PerformanceAnalytics;
