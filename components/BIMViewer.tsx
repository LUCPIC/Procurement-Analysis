import React, { useState } from 'react';
import { Layers, Cuboid, Eye, AlertCircle, Upload, Save, Link } from 'lucide-react';

const BIMViewer: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  
  // Editable State
  const [elements, setElements] = useState([
    { id: 'Wall-01', type: 'Structural Wall', material: 'Concrete C35', volume: '12m³', cost: '$4,200', status: 'Installed', scheduleId: 'A1010' },
    { id: 'Column-A1', type: 'Column', material: 'Reinforced Concrete', volume: '2.5m³', cost: '$900', status: 'In Progress', scheduleId: 'A1020' },
    { id: 'Slab-L2', type: 'Floor Slab', material: 'Post-tensioned Concrete', volume: '45m³', cost: '$15,500', status: 'Pending', scheduleId: '' },
  ]);

  const handleUpdateStatus = (id: string, newStatus: string) => {
    setElements(elements.map(e => e.id === id ? { ...e, status: newStatus } : e));
  };

  const handleLinkSchedule = (id: string, scheduleId: string) => {
    setElements(elements.map(e => e.id === id ? { ...e, scheduleId } : e));
  };

  const handleUploadModel = () => {
      // Simulate
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.ifc, .rvt, .nwd';
      input.onchange = (e: any) => {
          const file = e.target.files[0];
          if(file) alert(`Simulated: Loaded BIM Model "${file.name}"`);
      };
      input.click();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden h-[600px] flex flex-col transition-colors">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
        <h3 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <Cuboid className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          BIM Model Viewer (Level 2 - Structural)
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={handleUploadModel}
            className="px-3 py-1 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1"
          >
              <Upload className="w-3 h-3"/> Upload Model
          </button>
          <button className="px-3 py-1 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded hover:bg-slate-50 dark:hover:bg-slate-700">Clash Detection</button>
          <button className="px-3 py-1 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded hover:bg-slate-50 dark:hover:bg-slate-700">Quantity Takeoff</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Visual Simulation Area */}
        <div className="flex-1 bg-slate-900 relative p-8 flex items-center justify-center overflow-hidden">
            {/* Abstract 3D Representation using CSS */}
            <div className="relative w-64 h-64 transform rotate-x-60 rotate-z-45 preserve-3d">
                <div 
                    onClick={() => setSelectedElement('Slab-L2')}
                    className={`absolute inset-0 bg-indigo-500/30 border-2 border-indigo-400 cursor-pointer transition-colors duration-300 hover:bg-indigo-500/50 ${selectedElement === 'Slab-L2' ? 'bg-indigo-500/60 border-indigo-200' : ''}`}
                    style={{ transform: 'translateZ(0px)' }}
                >
                    <span className="absolute top-2 left-2 text-white/50 text-xs">Slab L2</span>
                </div>
                
                <div 
                    onClick={() => setSelectedElement('Wall-01')}
                    className={`absolute top-0 left-0 w-4 h-32 bg-emerald-500/40 border-2 border-emerald-400 cursor-pointer transition-colors duration-300 hover:bg-emerald-500/60 ${selectedElement === 'Wall-01' ? 'bg-emerald-500/70 border-white' : ''}`}
                    style={{ transform: 'translateZ(0px) rotateX(-90deg)', transformOrigin: 'top' }}
                ></div>

                 <div 
                    onClick={() => setSelectedElement('Column-A1')}
                    className={`absolute bottom-8 right-8 w-8 h-8 bg-amber-500/40 border-2 border-amber-400 cursor-pointer transition-colors duration-300 hover:bg-amber-500/60 ${selectedElement === 'Column-A1' ? 'bg-amber-500/70 border-white' : ''}`}
                     style={{ transform: 'translateZ(0px) translateZ(32px)' }} 
                >
                     <div className="absolute inset-0 flex items-center justify-center text-[8px] text-white">Col</div>
                </div>
            </div>
            
            <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs p-2 rounded backdrop-blur-sm border border-white/10">
                <p>Interactive Mode: Select an element</p>
                <p className="text-slate-400">Rendering: Wireframe / Shaded</p>
            </div>
        </div>

        {/* Properties Panel */}
        <div className="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-200">
            Element Properties
          </div>
          <div className="p-4 flex-1 overflow-y-auto">
            {selectedElement ? (
              (() => {
                const el = elements.find(e => e.id === selectedElement);
                if (!el) return null;
                return (
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{el.id}</h4>
                        <div className="mt-2">
                             <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Status</label>
                             <select 
                                value={el.status} 
                                onChange={(e) => handleUpdateStatus(el.id, e.target.value)}
                                className={`w-full text-xs font-medium border-slate-300 dark:border-slate-600 rounded p-1.5 ${el.status === 'Installed' ? 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'}`}
                             >
                                 <option value="Pending">Pending</option>
                                 <option value="In Progress">In Progress</option>
                                 <option value="Installed">Installed</option>
                             </select>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400">Type</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{el.type}</p>
                        </div>
                         <div>
                            <p className="text-slate-500 dark:text-slate-400">Material</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{el.material}</p>
                        </div>
                         <div>
                            <p className="text-slate-500 dark:text-slate-400">Volume</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{el.volume}</p>
                        </div>
                         <div>
                            <p className="text-slate-500 dark:text-slate-400">Est. Cost</p>
                            <p className="font-medium text-slate-900 dark:text-slate-100">{el.cost}</p>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        <h5 className="text-sm font-semibold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                             <Link className="w-4 h-4 text-indigo-500" />
                            Schedule Integration
                        </h5>
                        <div className="flex items-center gap-2">
                            <input 
                                className="w-full text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded p-1.5"
                                placeholder="Primavera Activity ID"
                                value={el.scheduleId}
                                onChange={(e) => handleLinkSchedule(el.id, e.target.value)}
                            />
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                            Links installation progress to schedule task {el.scheduleId}.
                        </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        <h5 className="text-sm font-semibold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                             <AlertCircle className="w-4 h-4 text-orange-500" />
                            Procurement Status
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                            Material requisition approved. Delivery expected 24/10/2024. Linked to PO-7822.
                        </p>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 text-sm">
                <Layers className="w-8 h-8 mb-2 opacity-50" />
                <p>Select an element in the 3D view to see details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BIMViewer;