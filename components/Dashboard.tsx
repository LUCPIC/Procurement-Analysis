import React, { useState } from 'react';
import { MOCK_PROJECTS } from '../constants';
import { Project } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle, Clock, Edit2, X, Save, Coins } from 'lucide-react';

interface DashboardProps {
  currency?: { code: string; symbol: string; name: string; region: string };
  project: Project;
  setProject: React.Dispatch<React.SetStateAction<Project>>;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  currency = { code: 'USD', symbol: '$', name: 'US Dollar', region: 'Americas' },
  project,
  setProject
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Project>>({});

  const costData = [
    { month: 'Jan', budget: 4000, actual: 3800 },
    { month: 'Feb', budget: 8000, actual: 7900 },
    { month: 'Mar', budget: 12000, actual: 12500 },
    { month: 'Apr', budget: 16000, actual: 17200 },
    { month: 'May', budget: 20000, actual: 21000 },
    { month: 'Jun', budget: 24000, actual: 24500 },
  ];

  const handleEdit = () => {
      setEditForm({...project});
      setIsEditing(true);
  };

  const handleSave = () => {
      setProject({ ...project, ...editForm } as Project);
      setIsEditing(false);
  };

  const inputClass = "w-full border border-slate-300 dark:border-slate-600 rounded p-2.5 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 transition-colors";

  return (
    <div className="space-y-6 relative">
      {/* Edit Modal Overlay */}
      {isEditing && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 w-[500px] shadow-2xl border border-slate-200 dark:border-slate-700">
                  <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-lg text-slate-800 dark:text-white">Update Project Status</h3>
                      <button onClick={() => setIsEditing(false)}><X className="w-5 h-5 text-slate-500 dark:text-slate-400"/></button>
                  </div>
                  <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 flex justify-between">CPI (Cost Perf.) <span className="text-[10px] text-indigo-500 font-normal">Locked</span></label>
                              <input type="number" step="0.01" value={editForm.cpi} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} title="Modify in Performance Analytics tab" />
                          </div>
                          <div>
                              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 flex justify-between">SPI (Sched Perf.) <span className="text-[10px] text-indigo-500 font-normal">Locked</span></label>
                              <input type="number" step="0.01" value={editForm.spi} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} title="Modify in Performance Analytics tab" />
                          </div>
                           <div>
                              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Completion %</label>
                              <input type="number" value={editForm.completion} onChange={e => setEditForm({...editForm, completion: parseInt(e.target.value)})} className={inputClass} />
                          </div>
                           <div>
                              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Budget ({currency.symbol})</label>
                              <input type="number" value={editForm.budget} onChange={e => setEditForm({...editForm, budget: parseInt(e.target.value)})} className={inputClass} />
                          </div>
                      </div>
                      <button onClick={handleSave} className="w-full bg-indigo-600 text-white py-2.5 rounded hover:bg-indigo-700 flex justify-center items-center gap-2 font-medium transition-colors">
                          <Save className="w-4 h-4"/> Save Changes
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 group relative transition-colors">
            <button onClick={handleEdit} className="absolute top-2 right-2 p-1 text-slate-300 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Edit2 className="w-4 h-4"/>
            </button>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Cost Performance Index (CPI)</p>
                    <h3 className={`text-2xl font-bold mt-2 ${project.cpi >= 1 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {project.cpi}
                    </h3>
                </div>
                <div className={`p-2 rounded-lg ${project.cpi >= 1 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                    <TrendingUp className={`w-5 h-5 ${project.cpi >= 1 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">PMI Standard: &gt;1.0 is Good</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 group relative transition-colors">
             <button onClick={handleEdit} className="absolute top-2 right-2 p-1 text-slate-300 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Edit2 className="w-4 h-4"/>
            </button>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Schedule Performance Index (SPI)</p>
                    <h3 className={`text-2xl font-bold mt-2 ${project.spi >= 1 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {project.spi}
                    </h3>
                </div>
                <div className={`p-2 rounded-lg ${project.spi >= 1 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                    <Clock className={`w-5 h-5 ${project.spi >= 1 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">Ahead of schedule</p>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 group relative transition-colors">
             <button onClick={handleEdit} className="absolute top-2 right-2 p-1 text-slate-300 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <Edit2 className="w-4 h-4"/>
            </button>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Budget</p>
                    <h3 className="text-2xl font-bold mt-2 text-slate-800 dark:text-white">
                        {currency.symbol}{project.budget.toLocaleString()}
                    </h3>
                </div>
                <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                    <Coins className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">Current approved baseline</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Open Risks (High)</p>
                    <h3 className="text-2xl font-bold mt-2 text-orange-600 dark:text-orange-400">3</h3>
                </div>
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                    <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">Requires immediate mitigation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-6">Earned Value Analysis (Cumulative)</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={costData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.2} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `${currency.symbol}${value}`} />
                        <Tooltip 
                            formatter={(value: number) => [`${currency.symbol}${value.toLocaleString()}`, undefined]}
                            contentStyle={{
                                backgroundColor: 'var(--tw-colors-slate-800)', 
                                borderColor: 'var(--tw-colors-slate-700)', 
                                color: '#fff',
                                borderRadius: '8px', 
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                            }} 
                            itemStyle={{ color: '#fff' }}
                            labelStyle={{ color: '#94a3b8' }}
                        />
                        <Legend wrapperStyle={{paddingTop: '20px'}} />
                        <Line type="monotone" dataKey="budget" name="Planned Value (PV)" stroke="#94a3b8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="actual" name="Actual Cost (AC)" stroke="#6366f1" strokeWidth={2} activeDot={{r: 6}} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Schedule/Gantt Placeholder (Simplified) */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col transition-colors">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-slate-800 dark:text-white">Key Milestones</h3>
                <span className="text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded">On Track</span>
            </div>
            <div className="space-y-6 flex-1 overflow-y-auto">
                {[
                    { name: 'Substructure Completion', date: '15 Mar', status: 'Complete', progress: 100 },
                    { name: 'Superstructure Level 10', date: '22 May', status: 'In Progress', progress: 65 },
                    { name: 'Façade Installation Start', date: '01 Jun', status: 'Pending', progress: 0 },
                    { name: 'MEP First Fix', date: '10 Jun', status: 'Pending', progress: 0 },
                ].map((item, i) => (
                    <div key={i}>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-slate-700 dark:text-slate-300">{item.name}</span>
                            <span className="text-slate-500 dark:text-slate-400">{item.date}</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className={`h-full rounded-full transition-all duration-1000 ${item.status === 'Complete' ? 'bg-green-500' : 'bg-indigo-500'}`} 
                                style={{ width: `${item.progress}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;