import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronRight, User, Target, Award, Info, Clock, Zap, Layers } from 'lucide-react';
import { api } from '../api';
import GlassCard from '../components/GlassCard';
import EmployeeAnalysis from '../components/EmployeeAnalysis';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend 
} from 'recharts';

const EmployeeAnalytics = ({ initialFilter = '' }) => {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, statRes] = await Promise.all([
          api.getEmployees(100),
          axios.get('http://localhost:8000/dashboard-stats')
        ]);
        setEmployees(empRes.data);
        setStats(statRes.data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSelectEmployee = async (id) => {
    setSelectedId(id);
    try {
      const res = await api.getEmployeeDetails(id);
      setSelectedEmployee(res.data);
    } catch (err) {
      console.error("Error fetching employee details:", err);
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.Name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.Employee_ID.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'risk' ? emp.At_Risk === 1 : 
                         activeFilter === 'high' ? emp.Performance_Category === 'High' : true;
    return matchesSearch && matchesFilter;
  });

  const chartData = stats && stats.dept_performance_dist ? Object.entries(stats.dept_performance_dist).map(([dept, counts]) => ({
    name: dept,
    High: counts.High || 0,
    Medium: counts.Medium || 0,
    Low: counts.Low || 0
  })) : [];

  if (loading) return (
    <div className="h-96 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight">Employee Directory</h1>
          <p className="text-slate-400 text-sm mt-1">Comprehensive list of workforce performance and AI risk markers.</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setActiveFilter('')}
             className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeFilter === '' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
           >
             All Units
           </button>
           <button 
             onClick={() => setActiveFilter('risk')}
             className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeFilter === 'risk' ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/20' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
           >
             Risk Markers
           </button>
           <button 
             onClick={() => setActiveFilter('high')}
             className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeFilter === 'high' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
           >
             High Performance
           </button>
        </div>
      </div>

      {/* Distribution Chart */}
      <GlassCard className="overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-900/50">
          <Layers size={16} className="text-blue-500" />
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Departmental Breakdown</h3>
        </div>
        <div className="h-[250px] p-6 relative">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
              <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
              <Bar dataKey="High" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Medium" stackId="a" fill="#3b82f6" />
              <Bar dataKey="Low" stackId="a" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 relative">
        {/* Registry Table */}
        <div className="xl:col-span-2 space-y-4">
          <GlassCard className="p-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search employees by name or ID..." 
                className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-6 text-sm text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-900/50 border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Department</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Score</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredEmployees.map((emp) => (
                    <tr 
                      key={emp.Employee_ID}
                      onClick={() => handleSelectEmployee(emp.Employee_ID)}
                      className={`group cursor-pointer transition-colors ${selectedId === emp.Employee_ID ? 'bg-blue-600/10' : 'hover:bg-slate-800/30'}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 text-slate-400 font-bold text-xs">
                            {emp.Name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-blue-400 transition-colors">{emp.Name}</p>
                            <p className="text-[10px] text-slate-500 font-mono">{emp.Employee_ID}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-semibold text-slate-300">{emp.Department}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`text-xs font-bold font-mono ${(emp.Performance_Score * 100) > 80 ? 'text-emerald-400' : (emp.Performance_Score * 100) < 40 ? 'text-rose-400' : 'text-blue-400'}`}>
                          {(emp.Performance_Score * 100).toFixed(0)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          emp.Performance_Category === 'High' ? 'bg-emerald-500/10 text-emerald-400' : 
                          emp.Performance_Category === 'Low' ? 'bg-rose-500/10 text-rose-400' : 
                          'bg-blue-500/10 text-blue-400'
                        }`}>
                          {emp.Performance_Category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <ChevronRight size={16} className={`text-slate-600 transition-transform ${selectedId === emp.Employee_ID ? 'translate-x-1 text-blue-500' : 'group-hover:translate-x-1 group-hover:text-slate-400'}`} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        {/* Intelligence Side Panel */}
        <div className="hidden xl:block">
          <div className="sticky top-8">
            <AnimatePresence mode="wait">
              {selectedEmployee ? (
                <EmployeeAnalysis 
                  key={selectedId} 
                  employee={selectedEmployee} 
                  onClose={() => { setSelectedId(null); setSelectedEmployee(null); }} 
                />
              ) : (
                <GlassCard className="p-12 flex flex-col items-center justify-center text-center border-dashed border-slate-700 bg-transparent">
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 text-slate-700">
                    <User size={32} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-2">Employee Insights</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">Select an employee from the registry to perform deep neural analysis and risk assessment.</p>
                </GlassCard>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeAnalytics;
