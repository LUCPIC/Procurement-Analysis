import React, { useState } from 'react';
import { MOCK_RISKS } from '../constants';
import { Risk, RiskLevel } from '../types';
import { assessProjectRisks } from '../services/geminiService';
import { AlertTriangle, Plus, ShieldAlert, Sparkles, Trash2, Save, X } from 'lucide-react';

const RiskRegister: React.FC = () => {
  const [risks, setRisks] = useState<Risk[]>(MOCK_RISKS);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [projectContext, setProjectContext] = useState("High-rise residential tower in downtown urban area with limited site access and adjacent historical buildings.");
  
  // State for adding/editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Risk>>({});

  const calculateLevel = (prob: number, impact: number): RiskLevel => {
    const score = prob * impact;
    if (score >= 15) return RiskLevel.CRITICAL;
    if (score >= 10) return RiskLevel.HIGH;
    if (score >= 5) return RiskLevel.MEDIUM;
    return RiskLevel.LOW;
  };

  const handleAIAssessment = async () => {
    if (!projectContext) return;
    setIsAnalyzing(true);
    try {
      const resultJson = await assessProjectRisks(projectContext);
      const newRisksRaw = JSON.parse(resultJson);
      
      const newRisks: Risk[] = newRisksRaw.map((r: any, idx: number) => ({
        id: `AI-${Date.now()}-${idx}`,
        description: r.title,
        category: 'Execution', // Default
        probability: 3,
        impact: 4,
        level: calculateLevel(3, 4),
        mitigationStrategy: r.mitigation
      }));

      setRisks(prev => [...newRisks, ...prev]);
    } catch (e) {
      console.error("Failed to parse AI risks", e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddManual = () => {
      const newId = `MAN-${Date.now()}`;
      const newRisk: Risk = {
          id: newId,
          description: '',
          category: 'Safety',
          probability: 1,
          impact: 1,
          level: calculateLevel(1, 1),
          mitigationStrategy: ''
      };
      setRisks([newRisk, ...risks]);
      setEditingId(newId);
      setEditForm(newRisk);
  };

  const startEdit = (risk: Risk) => {
      setEditingId(risk.id);
      setEditForm({...risk});
  };

  const cancelEdit = () => {
      // If it was a new unsaved risk, remove it
      if (editingId && editingId.startsWith('MAN-') && !editForm.description) {
          setRisks(risks.filter(r => r.id !== editingId));
      }
      setEditingId(null);
      setEditForm({});
  };

  const saveEdit = () => {
      if (!editingId) return;
      setRisks(risks.map(r => r.id === editingId ? { ...r, ...editForm } as Risk : r));
      setEditingId(null);
      setEditForm({});
  };

  const deleteRisk = (id: string) => {
      setRisks(risks.filter(r => r.id !== id));
  };

  const getRiskColor = (level: RiskLevel) => {
    switch(level) {
      case RiskLevel.CRITICAL: return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-200 dark:border-red-900';
      case RiskLevel.HIGH: return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 border-orange-200 dark:border-orange-900';
      case RiskLevel.MEDIUM: return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-900';
      default: return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-200 dark:border-green-900';
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Safety': return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800/50';
      case 'Financial': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50';
      case 'Schedule': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 border-orange-200 dark:border-orange-800/50';
      case 'Design': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800/50';
      case 'Execution': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800/50';
      case 'Environmental': return 'bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800/50';
      default: return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  const LEGEND_CATEGORIES = [
    { name: 'Safety', color: getCategoryColor('Safety') },
    { name: 'Financial', color: getCategoryColor('Financial') },
    { name: 'Schedule', color: getCategoryColor('Schedule') },
    { name: 'Design', color: getCategoryColor('Design') },
    { name: 'Execution', color: getCategoryColor('Execution') },
    { name: 'Environmental', color: getCategoryColor('Environmental') },
  ];

  const inputClass = "w-full p-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 text-sm";
  const selectClass = "w-full p-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm";

  const sortedRisks = [...risks].sort((a, b) => {
    const scoreA = (a.probability || 1) * (a.impact || 1);
    const scoreB = (b.probability || 1) * (b.impact || 1);
    return scoreB - scoreA;
  });

  return (
    <div className="space-y-6">
      {/* AI Risk Discovery Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/40 p-6 rounded-xl border border-blue-100 dark:border-slate-800 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              AI Risk Discovery (PMI Standard)
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              Describe current project context to identify latent execution risks.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <textarea
            value={projectContext}
            onChange={(e) => setProjectContext(e.target.value)}
            className="flex-1 p-3 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white min-h-[80px]"
            placeholder="Describe project context e.g. 'Offshore wind farm installation during winter season...'"
          />
          <button
            onClick={handleAIAssessment}
            disabled={isAnalyzing}
            className="px-6 py-2 bg-indigo-600 dark:bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2 h-fit self-start"
          >
            {isAnalyzing ? (
              <span className="animate-pulse">Analyzing...</span>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4" />
                Assess Risks
              </>
            )}
          </button>
        </div>
      </div>

      {/* Category Legend */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mr-2">Risk Categories:</span>
        {LEGEND_CATEGORIES.map(cat => (
          <div key={cat.name} className={`px-3 py-1 rounded-full text-xs font-medium border ${cat.color}`}>
            {cat.name}
          </div>
        ))}
      </div>

      {/* Risk Matrix Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
            <h3 className="font-semibold text-slate-800 dark:text-white">Risk Register</h3>
            <button 
                onClick={handleAddManual}
                className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-700 flex items-center gap-1"
            >
                <Plus className="w-4 h-4" /> Add Manual Risk
            </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Risk Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Prob.</th>
                <th className="px-4 py-3">Impact</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3 w-1/3">Mitigation Strategy</th>
                <th className="px-4 py-3 w-16">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sortedRisks.map((risk, index) => (
                <tr key={risk.id} className={`${index < 10 ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : ''} hover:bg-slate-50 dark:hover:bg-slate-800/50 group transition-colors`}>
                  {editingId === risk.id ? (
                      // Edit Mode Row
                      <>
                        <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300 text-xs">
                          <div className="flex flex-col gap-1">
                             <span>{risk.id}</span>
                             {index < 10 && <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded w-fit">TOP 10</span>}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                            <input 
                                className={inputClass}
                                value={editForm.description || ''}
                                onChange={e => setEditForm({...editForm, description: e.target.value})}
                            />
                        </td>
                        <td className="px-4 py-3">
                            <select 
                                className={selectClass}
                                value={editForm.category}
                                onChange={e => setEditForm({...editForm, category: e.target.value as any})}
                            >
                                <option>Safety</option>
                                <option>Financial</option>
                                <option>Schedule</option>
                                <option>Design</option>
                                <option>Execution</option>
                                <option>Environmental</option>
                            </select>
                        </td>
                        <td className="px-4 py-3"><input type="number" min="1" max="5" className={`w-12 ${inputClass}`} value={editForm.probability} onChange={e => { const p = parseInt(e.target.value) || 1; setEditForm({...editForm, probability: p, level: calculateLevel(p, editForm.impact || 1)})}} /></td>
                        <td className="px-4 py-3"><input type="number" min="1" max="5" className={`w-12 ${inputClass}`} value={editForm.impact} onChange={e => { const i = parseInt(e.target.value) || 1; setEditForm({...editForm, impact: i, level: calculateLevel(editForm.probability || 1, i)})}} /></td>
                        <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold border ${getRiskColor(editForm.level || RiskLevel.LOW)}`}>
                            {editForm.level}
                            </span>
                        </td>
                        <td className="px-4 py-3">
                             <input 
                                className={inputClass}
                                value={editForm.mitigationStrategy || ''}
                                onChange={e => setEditForm({...editForm, mitigationStrategy: e.target.value})}
                            />
                        </td>
                        <td className="px-4 py-3 flex gap-1">
                            <button onClick={saveEdit} className="text-green-600 dark:text-green-400 hover:text-green-800"><Save className="w-4 h-4"/></button>
                            <button onClick={cancelEdit} className="text-red-500 hover:text-red-700"><X className="w-4 h-4"/></button>
                        </td>
                      </>
                  ) : (
                      // Display Mode Row
                      <>
                        <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300 text-xs">
                          <div className="flex flex-col gap-1">
                             <span>{risk.id}</span>
                             {index < 10 && <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded w-fit">TOP 10</span>}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-800 dark:text-slate-200 cursor-pointer hover:text-indigo-600" onClick={() => startEdit(risk)}>{risk.description}</td>
                        <td className="px-4 py-3">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(risk.category)}`}>
                                {risk.category}
                            </span>
                        </td>
                        <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-300">{risk.probability}</td>
                        <td className="px-4 py-3 text-center text-slate-600 dark:text-slate-300">{risk.impact}</td>
                        <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold border ${getRiskColor(risk.level)}`}>
                            {risk.level}
                            </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{risk.mitigationStrategy}</td>
                        <td className="px-4 py-3 text-center">
                            <button onClick={() => deleteRisk(risk.id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </td>
                      </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiskRegister;