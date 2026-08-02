import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, MOCK_PROJECTS } from './constants';
import Dashboard from './components/Dashboard';
import Procurement from './components/Procurement';
import RiskRegister from './components/RiskRegister';
import Contracts from './components/Contracts';
import BIMViewer from './components/BIMViewer';
import CostSchedule from './components/CostSchedule';
import Settings from './components/Settings';
import DataHub from './components/DataHub';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import { HardHat, LogOut, Bell, User, ChevronDown } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', region: 'Americas' },
  { code: 'EUR', symbol: '€', name: 'Euro', region: 'Europe' },
  { code: 'GBP', symbol: '£', name: 'British Pound', region: 'Europe' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', region: 'Asia' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', region: 'Asia' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', region: 'Oceania' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', region: 'Africa' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [project, setProject] = useState(MOCK_PROJECTS[0]);

  const MOCK_USERS = [
    { id: '1', initials: 'JS', name: 'John Smith', role: 'Project Director', color: 'from-indigo-500 to-purple-500' },
    { id: '2', initials: 'AD', name: 'Alice Doe', role: 'Cost Engineer', color: 'from-emerald-500 to-teal-500' },
    { id: '3', initials: 'MR', name: 'Michael Ross', role: 'Procurement Manager', color: 'from-orange-500 to-amber-500' },
  ];
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[0]);

  const handleShare = () => {
      alert(`Simulated: Link copied to clipboard to share with other project members.`);
      setShowUserDropdown(false);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard currency={currency} project={project} setProject={setProject} />;
      case 'datahub': return <DataHub />;
      case 'performance': return <PerformanceAnalytics currency={currency} project={project} setProject={setProject} />;
      case 'procurement': return <Procurement />;
      case 'risk': return <RiskRegister />;
      case 'contracts': return <Contracts />;
      case 'bim': return <BIMViewer />;
      case 'cost': return <CostSchedule />;
      case 'settings': return <Settings darkMode={darkMode} setDarkMode={setDarkMode} />;
      default: return <Dashboard currency={currency} project={project} setProject={setProject} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 dark:bg-slate-950 border-r border-slate-800 text-white flex flex-col flex-shrink-0 transition-all duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <HardHat className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">PROCAN</span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 relative">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 cursor-pointer transition-colors" onClick={() => setShowUserDropdown(!showUserDropdown)}>
            <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${currentUser.color} flex items-center justify-center text-xs font-bold text-white`}>
              {currentUser.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-400 truncate">{currentUser.role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 hover:text-white" />
          </div>

          {showUserDropdown && (
            <div className="absolute bottom-full left-4 right-4 mb-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
              <div className="p-2">
                <p className="text-xs font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">Switch User</p>
                {MOCK_USERS.map(u => (
                  <button 
                    key={u.id}
                    className={`w-full flex items-center gap-3 px-2 py-2 rounded text-left hover:bg-slate-700 transition-colors ${currentUser.id === u.id ? 'bg-slate-700/50' : ''}`}
                    onClick={() => {
                      setCurrentUser(u);
                      setShowUserDropdown(false);
                    }}
                  >
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-tr ${u.color} flex items-center justify-center text-[10px] font-bold text-white`}>
                      {u.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white leading-none">{u.name}</p>
                      <p className="text-xs text-slate-400 mt-1">{u.role}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="border-t border-slate-700 p-2">
                 <button 
                    onClick={handleShare}
                    className="w-full flex items-center gap-2 px-2 py-2 rounded text-left hover:bg-slate-700 transition-colors text-indigo-400 text-sm font-medium"
                  >
                    Share Access Link
                  </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 flex-shrink-0 z-10 transition-colors duration-200">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">
              {NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Project: Skyline Plaza Tower A (P-101)</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
                <button 
                  onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg transition-colors"
                >
                  <span className="w-5 text-center font-bold">{currency.symbol}</span>
                  {currency.code}
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
                {showCurrencyDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowCurrencyDropdown(false)}></div>
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-20 py-2">
                      <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Select Currency</div>
                      {CURRENCIES.map(c => (
                        <button
                          key={c.code}
                          onClick={() => { setCurrency(c); setShowCurrencyDropdown(false); }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-3 ${currency.code === c.code ? 'text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50 dark:bg-indigo-900/10' : 'text-slate-700 dark:text-slate-200'}`}
                        >
                          <span className="w-5 text-center font-bold">{c.symbol}</span>
                          <span className="flex-1">{c.name}</span>
                          <span className="text-xs text-slate-400">{c.code}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
             </div>
             <button className="relative p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
             </button>
             <button className="px-4 py-2 bg-slate-900 dark:bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-slate-800 dark:hover:bg-indigo-700 transition-colors">
                New Project
             </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8">
            <div className="max-w-7xl mx-auto">
                {renderContent()}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;