import React, { useState } from 'react';
import { MOCK_COST_ITEMS, MOCK_SCHEDULE_TASKS } from '../constants';
import { CostItem, ScheduleTask } from '../types';
import { BarChart3, Calendar, Upload, Plus, Download, Save, Trash2, Edit2, X } from 'lucide-react';

const CostSchedule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cost' | 'schedule'>('cost');
  const [costItems, setCostItems] = useState<CostItem[]>(MOCK_COST_ITEMS);
  const [scheduleTasks, setScheduleTasks] = useState<ScheduleTask[]>(MOCK_SCHEDULE_TASKS);
  
  // State for adding new items
  const [isAddingCost, setIsAddingCost] = useState(false);
  const [newCostItem, setNewCostItem] = useState<Partial<CostItem>>({});
  
  // State for editing items
  const [editingCostId, setEditingCostId] = useState<string | null>(null);
  const [editCostForm, setEditCostForm] = useState<Partial<CostItem>>({});

  const startEditCost = (item: CostItem) => {
    setEditingCostId(item.id);
    setEditCostForm({...item});
  };

  const cancelEditCost = () => {
    setEditingCostId(null);
    setEditCostForm({});
  };

  const saveEditCost = () => {
    if (!editingCostId) return;
    const form = editCostForm as CostItem;
    const variance = form.budget - form.forecast; // simple variance calc
    setCostItems(costItems.map(i => i.id === editingCostId ? { ...i, ...form, variance } : i));
    setEditingCostId(null);
    setEditCostForm({});
  };

  const handleUpload = (type: 'sap' | 'p6') => {
    // Simulate file upload
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'sap' ? '.csv, .xml' : '.xer, .xml';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        alert(`Simulating import of ${file.name} into ${type === 'sap' ? 'SAP Cost Ledger' : 'Primavera Schedule'}. Data updated.`);
        // In a real app, parse file here.
      }
    };
    input.click();
  };

  const handleAddCostItem = () => {
    if (newCostItem.code && newCostItem.description) {
      setCostItems([...costItems, {
        id: Math.random().toString(36).substr(2, 9),
        code: newCostItem.code,
        description: newCostItem.description,
        budget: Number(newCostItem.budget) || 0,
        actual: 0,
        forecast: Number(newCostItem.budget) || 0,
        variance: 0
      } as CostItem]);
      setIsAddingCost(false);
      setNewCostItem({});
    }
  };

  const handleDeleteCost = (id: string) => {
    setCostItems(costItems.filter(i => i.id !== id));
  };

  const updateTaskProgress = (id: string, progress: number) => {
    setScheduleTasks(scheduleTasks.map(t => 
      t.id === id ? { ...t, progress: Math.min(100, Math.max(0, progress)), status: progress === 100 ? 'Complete' : progress > 0 ? 'In Progress' : 'Not Started' } : t
    ));
  };
  
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(null);
  const [editScheduleForm, setEditScheduleForm] = useState<Partial<ScheduleTask>>({});

  const startEditSchedule = (task: ScheduleTask) => {
    setEditingScheduleId(task.id);
    setEditScheduleForm({...task});
  };

  const cancelEditSchedule = () => {
    setEditingScheduleId(null);
    setEditScheduleForm({});
  };

  const saveEditSchedule = () => {
    if (!editingScheduleId) return;
    setScheduleTasks(scheduleTasks.map(t => t.id === editingScheduleId ? { ...t, ...editScheduleForm } as ScheduleTask : t));
    setEditingScheduleId(null);
    setEditScheduleForm({});
  };

  const inputClass = "w-full p-2 text-sm border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500";

  return (
    <div className="space-y-6">
      <div className="flex border-b border-slate-200 dark:border-slate-800 justify-between items-center">
        <div className="flex">
            <button
                onClick={() => setActiveTab('cost')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'cost' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
            >
                <BarChart3 className="w-4 h-4" /> Cost Control (SAP)
            </button>
            <button
                onClick={() => setActiveTab('schedule')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'schedule' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
            >
                <Calendar className="w-4 h-4" /> Schedule (Primavera P6)
            </button>
        </div>
        <div className="pb-2 px-4">
            <button 
                onClick={() => handleUpload(activeTab === 'cost' ? 'sap' : 'p6')}
                className="text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 shadow-sm transition-colors"
            >
                <Upload className="w-4 h-4" />
                Import {activeTab === 'cost' ? 'SAP / ERP' : 'Primavera .xer'}
            </button>
        </div>
      </div>

      {activeTab === 'cost' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                <h3 className="font-semibold text-slate-800 dark:text-white">Budget vs Actuals</h3>
                <button 
                    onClick={() => setIsAddingCost(true)}
                    className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:text-indigo-700 flex items-center gap-1"
                >
                    <Plus className="w-4 h-4" /> Add Line Item
                </button>
            </div>
            
            {isAddingCost && (
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/10 border-b border-indigo-100 dark:border-indigo-900 grid grid-cols-5 gap-4 items-end">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">SAP Code</label>
                        <input type="text" className={inputClass} value={newCostItem.code || ''} onChange={e => setNewCostItem({...newCostItem, code: e.target.value})} placeholder="e.g. 10.20.1" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Description</label>
                        <input type="text" className={inputClass} value={newCostItem.description || ''} onChange={e => setNewCostItem({...newCostItem, description: e.target.value})} placeholder="Work package description" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Budget</label>
                        <input type="number" className={inputClass} value={newCostItem.budget || ''} onChange={e => setNewCostItem({...newCostItem, budget: Number(e.target.value)})} placeholder="0.00" />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={handleAddCostItem} className="flex-1 bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 text-sm">Save</button>
                        <button onClick={() => setIsAddingCost(false)} className="px-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 rounded hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">Cancel</button>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-100 dark:border-slate-800">
                        <tr>
                            <th className="px-6 py-3">Code</th>
                            <th className="px-6 py-3">Description</th>
                            <th className="px-6 py-3 text-right">Budget</th>
                            <th className="px-6 py-3 text-right">Actual</th>
                            <th className="px-6 py-3 text-right">Forecast</th>
                            <th className="px-6 py-3 text-right">Variance</th>
                            <th className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {costItems.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 group transition-colors">
                                {editingCostId === item.id ? (
                                    <>
                                        <td className="px-6 py-3">
                                            <input className={inputClass} value={editCostForm.code || ''} onChange={e => setEditCostForm({...editCostForm, code: e.target.value})} />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input className={inputClass} value={editCostForm.description || ''} onChange={e => setEditCostForm({...editCostForm, description: e.target.value})} />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input type="number" className={inputClass} value={editCostForm.budget || 0} onChange={e => setEditCostForm({...editCostForm, budget: Number(e.target.value)})} />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input type="number" className={inputClass} value={editCostForm.actual || 0} onChange={e => setEditCostForm({...editCostForm, actual: Number(e.target.value)})} />
                                        </td>
                                        <td className="px-6 py-3">
                                            <input type="number" className={inputClass} value={editCostForm.forecast || 0} onChange={e => setEditCostForm({...editCostForm, forecast: Number(e.target.value)})} />
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                            {/* Auto calculated on save */}
                                        </td>
                                        <td className="px-6 py-3 text-center flex gap-1 justify-center items-center h-full">
                                            <button onClick={saveEditCost} className="text-green-600 hover:text-green-800"><Save className="w-4 h-4"/></button>
                                            <button onClick={cancelEditCost} className="text-red-500 hover:text-red-700"><X className="w-4 h-4"/></button>
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td className="px-6 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">{item.code}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white cursor-pointer hover:text-indigo-600" onClick={() => startEditCost(item)}>{item.description}</td>
                                        <td className="px-6 py-3 text-right text-slate-900 dark:text-slate-200">${item.budget.toLocaleString()}</td>
                                        <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">${item.actual.toLocaleString()}</td>
                                        <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">${item.forecast.toLocaleString()}</td>
                                        <td className={`px-6 py-3 text-right font-medium ${item.variance < 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                            ${item.variance.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-3 text-center flex items-center justify-center gap-2">
                                            <button onClick={() => startEditCost(item)} className="text-slate-400 hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDeleteCost(item.id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </>
                                )}
                            </tr>
                        ))}
                        <tr className="bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white border-t border-slate-200 dark:border-slate-700">
                            <td className="px-6 py-3" colSpan={2}>Total</td>
                            <td className="px-6 py-3 text-right">${costItems.reduce((acc, i) => acc + i.budget, 0).toLocaleString()}</td>
                            <td className="px-6 py-3 text-right">${costItems.reduce((acc, i) => acc + i.actual, 0).toLocaleString()}</td>
                            <td className="px-6 py-3 text-right">${costItems.reduce((acc, i) => acc + i.forecast, 0).toLocaleString()}</td>
                            <td className="px-6 py-3 text-right">
                                ${(costItems.reduce((acc, i) => acc + i.budget, 0) - costItems.reduce((acc, i) => acc + i.forecast, 0)).toLocaleString()}
                            </td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
             <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800 dark:text-white">Primavera P6 Activity List</h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">Last Sync: Today, 09:41 AM</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                     <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-100 dark:border-slate-800">
                        <tr>
                            <th className="px-6 py-3">Activity ID</th>
                            <th className="px-6 py-3">Task Name</th>
                            <th className="px-6 py-3">Start</th>
                            <th className="px-6 py-3">Finish</th>
                            <th className="px-6 py-3">Float</th>
                            <th className="px-6 py-3 text-center">Progress %</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                         {scheduleTasks.map((task) => (
                             <tr key={task.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                                 {editingScheduleId === task.id ? (
                                    <>
                                         <td className="px-6 py-3 font-mono text-xs text-indigo-600 dark:text-indigo-400">{task.id}</td>
                                         <td className="px-6 py-3">
                                             <input className={inputClass} value={editScheduleForm.name || ''} onChange={e => setEditScheduleForm({...editScheduleForm, name: e.target.value})} />
                                         </td>
                                         <td className="px-6 py-3">
                                             <input type="date" className={inputClass} value={editScheduleForm.start || ''} onChange={e => setEditScheduleForm({...editScheduleForm, start: e.target.value})} />
                                         </td>
                                         <td className="px-6 py-3">
                                             <input type="date" className={inputClass} value={editScheduleForm.finish || ''} onChange={e => setEditScheduleForm({...editScheduleForm, finish: e.target.value})} />
                                         </td>
                                         <td className="px-6 py-3">
                                             <input type="number" className={inputClass} value={editScheduleForm.float || 0} onChange={e => setEditScheduleForm({...editScheduleForm, float: Number(e.target.value)})} />
                                         </td>
                                         <td className="px-6 py-3">
                                             <input type="number" min="0" max="100" className={inputClass} value={editScheduleForm.progress || 0} onChange={e => setEditScheduleForm({...editScheduleForm, progress: Number(e.target.value)})} />
                                         </td>
                                         <td className="px-6 py-3">
                                            <select 
                                                className={inputClass}
                                                value={editScheduleForm.status || ''}
                                                onChange={e => setEditScheduleForm({...editScheduleForm, status: e.target.value as any})}
                                            >
                                                <option>Not Started</option>
                                                <option>In Progress</option>
                                                <option>Complete</option>
                                            </select>
                                         </td>
                                         <td className="px-6 py-3 text-center flex gap-1 justify-center items-center h-full">
                                            <button onClick={saveEditSchedule} className="text-green-600 hover:text-green-800"><Save className="w-4 h-4"/></button>
                                            <button onClick={cancelEditSchedule} className="text-red-500 hover:text-red-700"><X className="w-4 h-4"/></button>
                                         </td>
                                    </>
                                 ) : (
                                    <>
                                         <td className="px-6 py-3 font-mono text-xs text-indigo-600 dark:text-indigo-400">{task.id}</td>
                                         <td className="px-6 py-3 font-medium text-slate-800 dark:text-white cursor-pointer hover:text-indigo-600" onClick={() => startEditSchedule(task)}>{task.name}</td>
                                         <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{task.start}</td>
                                         <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{task.finish}</td>
                                         <td className={`px-6 py-3 font-medium ${task.float < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-400'}`}>{task.float}d</td>
                                         <td className="px-6 py-3 max-w-[150px]">
                                             <div className="flex items-center gap-2">
                                                <input 
                                                    type="range" 
                                                    min="0" 
                                                    max="100" 
                                                    value={task.progress} 
                                                    onChange={(e) => updateTaskProgress(task.id, parseInt(e.target.value))}
                                                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                                />
                                                <span className="text-xs font-medium w-8 text-slate-700 dark:text-slate-300">{task.progress}%</span>
                                             </div>
                                         </td>
                                         <td className="px-6 py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                task.status === 'Complete' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                                                task.status === 'In Progress' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                                                'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                                            }`}>
                                                {task.status}
                                            </span>
                                         </td>
                                         <td className="px-6 py-3 text-center">
                                            <button onClick={() => startEditSchedule(task)} className="text-slate-400 hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Edit2 className="w-4 h-4" />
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
      )}
    </div>
  );
};

export default CostSchedule;