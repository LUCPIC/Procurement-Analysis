import React, { useState } from 'react';
import { MOCK_TENDERS } from '../constants';
import { Tender } from '../types';
import { analyzeTenderCompliance } from '../services/geminiService';
import { FileSignature, Search, Bot, CheckCircle, Clock, FileText, Plus, Upload, Save, X, Edit2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Procurement: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>(MOCK_TENDERS);
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Edit/Create Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Tender>>({});

  const handleAnalyze = async (tender: Tender) => {
    setSelectedTender(tender);
    setAiAnalysis("");
    setIsAnalyzing(true);
    
    // Simulating fetching full tender doc content
    const mockTenderDoc = `Scope of Works for ${tender.title}: The contractor shall provide all labor, material and equipment necessary for the complete installation of the ${tender.package} systems. Works include rough-in, fixtures, and final testing. The timeline is strict 6 months. Payment terms are 60 days net.`;
    
    const analysis = await analyzeTenderCompliance(mockTenderDoc);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
  };

  const handleCreateNew = () => {
    const newTender: Tender = {
        id: `T-2024-${tenders.length + 1}`.padStart(10, '0'),
        title: 'New Package',
        package: 'General',
        closingDate: new Date().toISOString().split('T')[0],
        status: 'Draft',
        bidsReceived: 0,
        estimatedValue: 0
    };
    setSelectedTender(null);
    setEditForm(newTender);
    setIsEditing(true);
  };

  const handleEdit = (tender: Tender) => {
    setSelectedTender(tender);
    setEditForm({...tender});
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editForm.id || !editForm.title) return;
    
    const updatedTender = editForm as Tender;
    const exists = tenders.find(t => t.id === updatedTender.id);
    
    if (exists) {
        setTenders(tenders.map(t => t.id === updatedTender.id ? updatedTender : t));
    } else {
        setTenders([...tenders, updatedTender]);
    }
    
    setSelectedTender(updatedTender);
    setIsEditing(false);
  };

  const handleUploadDoc = () => {
      alert("Simulated: Tender specifications uploaded successfully.");
  };

  const inputClass = "w-full p-2.5 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 transition-colors";
  const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
      {/* List of Tenders */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-slate-800 dark:text-white">Active Tenders</h3>
            <button 
                onClick={handleCreateNew}
                className="p-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                title="Create New Tender"
            >
                <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search packages..." 
              className="w-full pl-9 pr-4 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
        </div>
        <div className="overflow-y-auto flex-1 bg-white dark:bg-slate-900">
          {tenders.map((tender) => (
            <div 
              key={tender.id}
              onClick={() => {
                setSelectedTender(tender);
                setIsEditing(false);
                setAiAnalysis("");
              }}
              className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${selectedTender?.id === tender.id && !isEditing ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-l-indigo-500 dark:border-l-indigo-400' : ''}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm truncate pr-2">{tender.title}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${tender.status === 'Open' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}>
                    {tender.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{tender.id} • {tender.package}</p>
              <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Due: {tender.closingDate}
                </span>
                <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                        ${(tender.estimatedValue / 1000000).toFixed(2)}M
                    </span>
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(tender);
                        }}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-indigo-600 transition-colors"
                        title="Edit Tender"
                    >
                        <Edit2 className="w-3 h-3" />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tender Detail or Edit Form */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden transition-colors">
        {isEditing ? (
             <div className="flex flex-col h-full">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">{editForm.id ? 'Edit Tender' : 'New Tender'}</h2>
                    <div className="flex gap-2">
                         <button 
                            onClick={() => setIsEditing(false)}
                            className="px-4 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 text-sm"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSave}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm flex items-center gap-2"
                        >
                            <Save className="w-4 h-4" /> Save Tender
                        </button>
                    </div>
                </div>
                <div className="p-8 space-y-6 overflow-y-auto flex-1">
                     <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-2">
                             <label className={labelClass}>Tender Title</label>
                             <input 
                                type="text" 
                                value={editForm.title || ''}
                                onChange={e => setEditForm({...editForm, title: e.target.value})}
                                className={inputClass}
                             />
                        </div>
                        <div>
                             <label className={labelClass}>Package Type</label>
                             <select 
                                value={editForm.package || ''}
                                onChange={e => setEditForm({...editForm, package: e.target.value})}
                                className={inputClass}
                             >
                                <option value="Mechanical, Electrical, Plumbing">MEP</option>
                                <option value="Envelope">Envelope</option>
                                <option value="Structural">Structural</option>
                                <option value="General">General</option>
                                <option value="Interiors">Interiors</option>
                             </select>
                        </div>
                        <div>
                             <label className={labelClass}>Status</label>
                             <select 
                                value={editForm.status || 'Draft'}
                                onChange={e => setEditForm({...editForm, status: e.target.value as any})}
                                className={inputClass}
                             >
                                <option value="Draft">Draft</option>
                                <option value="Open">Open</option>
                                <option value="Evaluated">Evaluated</option>
                                <option value="Awarded">Awarded</option>
                             </select>
                        </div>
                        <div>
                             <label className={labelClass}>Closing Date</label>
                             <input 
                                type="date" 
                                value={editForm.closingDate || ''}
                                onChange={e => setEditForm({...editForm, closingDate: e.target.value})}
                                className={inputClass}
                             />
                        </div>
                         <div>
                             <label className={labelClass}>Est. Value ($)</label>
                             <input 
                                type="number" 
                                value={editForm.estimatedValue || 0}
                                onChange={e => setEditForm({...editForm, estimatedValue: Number(e.target.value)})}
                                className={inputClass}
                             />
                        </div>
                     </div>

                     <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
                        <h4 className="font-medium text-slate-800 dark:text-white mb-4">Documentation</h4>
                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={handleUploadDoc}>
                            <Upload className="w-8 h-8 mb-2 text-indigo-500" />
                            <p className="text-sm">Click to upload Scope of Works, BOQ, or Drawings</p>
                        </div>
                     </div>
                </div>
             </div>
        ) : selectedTender ? (
          <>
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-white dark:bg-slate-900">
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">{selectedTender.title}</h2>
                <div className="flex gap-4 mt-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1"><FileText className="w-4 h-4"/> Package: {selectedTender.package}</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4"/> Bids: {selectedTender.bidsReceived}</span>
                </div>
              </div>
              <div className="flex gap-2">
                 <button 
                    onClick={() => handleEdit(selectedTender)}
                    className="px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                    Edit
                </button>
                <button 
                    onClick={() => handleAnalyze(selectedTender)}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                    disabled={isAnalyzing}
                >
                    <Bot className="w-4 h-4" />
                    {isAnalyzing ? 'Scanning...' : 'Analyze Scope'}
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950/50">
                {!aiAnalysis && !isAnalyzing && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                        <FileSignature className="w-12 h-12 mb-4 opacity-20" />
                        <p>Select "Analyze Scope" to run RICS/FIDIC compliance check.</p>
                    </div>
                )}
                
                {isAnalyzing && (
                    <div className="space-y-4 animate-pulse">
                        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
                        <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                    </div>
                )}

                {aiAnalysis && !isAnalyzing && (
                    <div className="prose prose-sm prose-slate dark:prose-invert max-w-none bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
                        <h3 className="text-indigo-700 dark:text-indigo-400 flex items-center gap-2 mb-4">
                            <Bot className="w-5 h-5" /> 
                            AI Procurement Advisor Report
                        </h3>
                        <ReactMarkdown>{aiAnalysis}</ReactMarkdown>
                    </div>
                )}
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600">
            <p>Select a tender to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Procurement;