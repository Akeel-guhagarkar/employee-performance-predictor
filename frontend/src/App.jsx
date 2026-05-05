import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, ShieldAlert, Scale, Database, 
  Settings, LogOut, Menu, X, Activity, BrainCircuit,
  Sun, Moon
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import FairnessDashboard from './pages/FairnessDashboard';
import EmployeeAnalytics from './pages/EmployeeAnalytics';
import DataUpload from './pages/DataUpload';
import ModelPerformance from './pages/ModelPerformance';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'risk', label: 'Risk Analysis', icon: ShieldAlert },
    { id: 'performance', label: 'Analytics', icon: Activity },
    { id: 'fairness', label: 'Fairness Audit', icon: Scale },
    { id: 'data', label: 'Data Hub', icon: Database },
  ];

  return (
    <div className={`flex h-screen font-sans overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'light bg-slate-50 text-slate-900'}`}>
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className={`flex flex-col z-50 border-r transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xl'}`}
      >
        <div className={`p-6 flex items-center gap-3 border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
            <BrainCircuit size={24} className="text-white" />
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
               <span className={`text-lg font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>EPI System</span>
               <span className={`text-[10px] font-medium uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Enterprise v4.0</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-5 py-10 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 group w-full relative
                ${activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)] scale-[1.02]' 
                  : isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800/50' : 'text-slate-500 hover:text-blue-600 hover:bg-slate-50'}
              `}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeGlow"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 blur-sm opacity-20" 
                />
              )}
              <item.icon size={22} className={activeTab === item.id ? 'scale-110 z-10' : 'group-hover:scale-110 transition-transform'} />
              {isSidebarOpen && (
                <span className="text-[13px] font-bold tracking-tight z-10">{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        <div className={`p-6 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="mb-6 px-4">
             <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Core Integrity: 100%</span>
             </div>
             <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-full bg-emerald-500/50" />
             </div>
          </div>
          <button className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all w-full ${isDarkMode ? 'text-slate-400 hover:text-rose-400' : 'text-slate-500 hover:text-rose-600 hover:bg-rose-50'}`}>
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-[13px] font-bold tracking-tight">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      <div className={`flex-1 flex flex-col min-w-0 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
        
        {/* Header */}
        <header className={`h-16 border-b flex items-center justify-between px-8 z-40 transition-colors duration-300 ${isDarkMode ? 'bg-slate-900/50 backdrop-blur-md border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className={`p-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className={`text-lg font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {navItems.find(i => i.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-all border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-white border-slate-200 text-blue-600 shadow-sm'}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className={`text-[11px] font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>System Live</span>
            </div>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
               <Settings size={18} className={isDarkMode ? 'text-slate-400' : 'text-slate-500'} />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className={`flex-1 overflow-y-auto p-8 custom-scrollbar transition-colors duration-300 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'employees' && <EmployeeAnalytics />}
              {activeTab === 'fairness' && <FairnessDashboard />}
              {activeTab === 'performance' && <ModelPerformance />}
              {activeTab === 'risk' && <EmployeeAnalytics initialFilter="risk" />}
              {activeTab === 'data' && <DataUpload />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
