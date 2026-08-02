import React, { useState } from 'react';
import { MOCK_CHANGE_ORDERS, MOCK_CLAUSES } from '../constants';
import { ChangeOrder, ContractClause } from '../types';
import { generateClaimDraft } from '../services/geminiService';
import { FileText, AlertCircle, PenTool, Check, X, MessageSquareWarning, Plus, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Contracts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'clauses' | 'changes' | 'claims'>('clauses');
  const [incident, setIncident] = useState('');
  const [claimDraft, setClaimDraft] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  
  // Data State
  const [changeOrders, setChangeOrders] = useState<ChangeOrder[]>(MOCK_CHANGE_ORDERS);
  
  // New Change Order State
  const [isAddingCO, setIsAddingCO] = useState(false);
  const [newCO, setNewCO] = useState<Partial<ChangeOrder>>({});
  
  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ChangeOrder>>({});

  const startEdit = (co: ChangeOrder) => {
      setEditingId(co.id);
      setEditForm({...co});
  };

  const cancelEdit = () => {
      setEditingId(null);
      setEditForm({});
  };

  const saveEdit = () => {
      if (!editingId) return;
      setChangeOrders(changeOrders.map(co => co.id === editingId ? { ...co, ...editForm } as ChangeOrder : co));
      setEditingId(null);
      setEditForm({});
  };

  const handleGenerateClaim = async () => {
    if (!incident) return;
    setIsDrafting(true);
    const draft = await generateClaimDraft(incident, 'FIDIC Red Book (1999)');
    setClaimDraft(draft);
    setIsDrafting(false);
  };

  const handleSaveCO = () => {
      if(newCO.title && newCO.amount) {
          const co: ChangeOrder = {
              id: `CO-${String(changeOrders.length + 1).padStart(3, '0')}`,
              title: newCO.title,
              date: new Date().toISOString().split('T')[0],
              amount: Number(newCO.amount),
              status: 'Pending',
              justification: newCO.justification || ''
          };
          setChangeOrders([...changeOrders, co]);
          setIsAddingCO(false);
          setNewCO({});
      }
  };

  const inputClass = "w-full p-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:ring-1 focus:ring-indigo-500";

  return (
    <div className="space-y-6">
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
            onClick={() => setActiveTab('clauses')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'clauses' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
        >
            Contract Clauses (FIDIC)
        </button>
        <button
            onClick={() => setActiveTab('changes')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'changes' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
        >
            Change Orders
        </button>
        <button
            onClick={() => setActiveTab('claims')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'claims' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
        >
            Claims Assistant
        </button>
      </div>

      <div className="min-h-[500px]">
        {activeTab === 'clauses' && (
             <div className="grid gap-4">
                {MOCK_CLAUSES.map(clause => (
                    <div key={clause.id} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold text-slate-800 dark:text-white">{clause.reference}: {clause.title}</h4>
                            <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 text-xs rounded">Standard Condition</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded border border-slate-100 dark:border-slate-800">
                            {clause.content}
                        </p>
                    </div>
                ))}
             </div>
        )}

        {activeTab === 'changes' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                    <h3 className="font-semibold text-slate-800 dark:text-white">Change Order Log</h3>
                    <button 
                        onClick={() => setIsAddingCO(true)}
                        className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 text-sm font-medium flex items-center gap-1"
                    >
                        <Plus className="w-4 h-4"/> New Change Order
                    </button>
                </div>
                
                {isAddingCO && (
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-900/10 border-b border-indigo-100 dark:border-indigo-900 space-y-3">
                        <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm">Draft New Variation</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <input 
                                className={inputClass} 
                                placeholder="Change Title" 
                                value={newCO.title || ''}
                                onChange={e => setNewCO({...newCO, title: e.target.value})}
                            />
                            <input 
                                className={inputClass} 
                                type="number" 
                                placeholder="Amount ($)" 
                                value={newCO.amount || ''}
                                onChange={e => setNewCO({...newCO, amount: Number(e.target.value)})}
                            />
                            <input 
                                className={`${inputClass} col-span-2`}
                                placeholder="Justification / Cause" 
                                value={newCO.justification || ''}
                                onChange={e => setNewCO({...newCO, justification: e.target.value})}
                            />
                        </div>
                        <div className="flex gap-2">
                            <button onClick={handleSaveCO} className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700">Save Variation</button>
                            <button onClick={() => setIsAddingCO(false)} className="bg-white dark:bg-slate-800 border dark:border-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1 rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-700">Cancel</button>
                        </div>
                    </div>
                )}

                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                        <tr>
                            <th className="px-6 py-3">Ref</th>
                            <th className="px-6 py-3">Title</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3 text-right">Amount</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {changeOrders.map(co => (
                            <tr key={co.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                                {editingId === co.id ? (
                                    <>
                                        <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">{co.id}</td>
                                        <td className="px-6 py-4 space-y-2">
                                            <input 
                                                className={inputClass}
                                                value={editForm.title || ''}
                                                onChange={e => setEditForm({...editForm, title: e.target.value})}
                                            />
                                            <input 
                                                className={inputClass}
                                                value={editForm.justification || ''}
                                                onChange={e => setEditForm({...editForm, justification: e.target.value})}
                                                placeholder="Justification"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <input 
                                                type="date"
                                                className={inputClass}
                                                value={editForm.date || ''}
                                                onChange={e => setEditForm({...editForm, date: e.target.value})}
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <input 
                                                type="number"
                                                className={inputClass}
                                                value={editForm.amount || 0}
                                                onChange={e => setEditForm({...editForm, amount: Number(e.target.value)})}
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <select 
                                                className={inputClass}
                                                value={editForm.status || ''}
                                                onChange={e => setEditForm({...editForm, status: e.target.value as any})}
                                            >
                                                <option>Pending</option>
                                                <option>Approved</option>
                                                <option>Rejected</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-right flex gap-1 justify-end items-center h-full pt-6">
                                            <button onClick={saveEdit} className="text-green-600 dark:text-green-400 hover:text-green-800"><Save className="w-4 h-4"/></button>
                                            <button onClick={cancelEdit} className="text-red-500 hover:text-red-700"><X className="w-4 h-4"/></button>
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">{co.id}</td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-900 dark:text-white cursor-pointer hover:text-indigo-600" onClick={() => startEdit(co)}>{co.title}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">{co.justification}</p>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{co.date}</td>
                                        <td className="px-6 py-4 text-right font-medium text-slate-700 dark:text-slate-300">${co.amount.toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                co.status === 'Approved' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 
                                                co.status === 'Pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                            }`}>
                                                {co.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => startEdit(co)} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <PenTool className="w-4 h-4 ml-auto" />
                                            </button>
                                        </td>
                                    </>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {activeTab === 'claims' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                        <MessageSquareWarning className="w-5 h-5 text-indigo-600 dark:text-indigo-400"/>
                        Draft Notice of Claim
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                        Describe the event causing delay or cost. The AI will generate a formal notice compliant with FIDIC Sub-Clause 20.1.
                    </p>
                    <textarea 
                        className="w-full h-32 p-3 border border-slate-300 dark:border-slate-600 rounded-lg text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 mb-4"
                        placeholder="e.g., Unforeseen archaeological discovery in Sector 4 stopped excavation for 5 days..."
                        value={incident}
                        onChange={(e) => setIncident(e.target.value)}
                    />
                    <button 
                        onClick={handleGenerateClaim}
                        disabled={isDrafting || !incident}
                        className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                         {isDrafting ? 'Drafting...' : 'Generate Claim Notice'}
                    </button>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner overflow-y-auto max-h-[500px]">
                    {claimDraft ? (
                        <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
                            <h4 className="text-xs uppercase tracking-wide text-slate-400 font-bold mb-2">AI Generated Draft</h4>
                            <ReactMarkdown>{claimDraft}</ReactMarkdown>
                            <div className="mt-6 flex gap-3">
                                <button 
                                    onClick={() => alert('Simulated: Draft saved to Claims Register.')}
                                    className="flex-1 py-2 bg-indigo-600 text-white rounded text-sm font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"
                                >
                                    <Check className="w-3 h-3"/> Approve & Save
                                </button>
                                <button 
                                    onClick={() => setClaimDraft('')}
                                    className="flex-1 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center gap-2"
                                >
                                    <X className="w-3 h-3"/> Discard
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 opacity-50">
                            <FileText className="w-12 h-12 mb-2" />
                            <p>Generated letter will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Contracts;