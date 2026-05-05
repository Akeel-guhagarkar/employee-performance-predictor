import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, BrainCircuit, Bot, User, Loader2 } from 'lucide-react';

const QUICK_REPLIES = [
  'Who are the top performers?',
  'Show at-risk employees',
  'What drives performance?',
  'How does SHAP work?',
  'Export a report',
];

const getBotResponse = (message) => {
  const m = message.toLowerCase();
  if (m.includes('top performer') || m.includes('high performer')) 
    return "Based on the latest predictions, employees with Last_Evaluation > 0.85 and Projects_Completed > 20 consistently rank as High Performers. Head to the **Employee Registry** and filter by 'High' to see the full list.";
  if (m.includes('risk') || m.includes('at risk'))
    return "⚠️ Our model flags employees as 'At Risk' when they have Satisfaction_Level < 0.35 AND Average_Monthly_Hours > 240, or a Performance Score < 45. You can view them in the **Risk Intelligence** tab.";
  if (m.includes('shap') || m.includes('explain'))
    return "SHAP (SHapley Additive exPlanations) measures each feature's contribution to a prediction. A **positive SHAP value** pushes the score higher (green bars), while a **negative value** pulls it down (red bars). Click any employee to see their individual SHAP chart.";
  if (m.includes('driv') || m.includes('factor') || m.includes('feature'))
    return "The top global drivers of performance in our XGBoost model are:\n1. 📊 **Last_Evaluation** (most impactful)\n2. 😊 **Satisfaction_Level**\n3. 📁 **Projects_Completed**\n4. ⏰ **Average_Monthly_Hours**";
  if (m.includes('export') || m.includes('download') || m.includes('report'))
    return "You can export data from the **Data Management** tab. Click 'Export Predictions CSV' to download all employee predictions, or click the 'Report' button on any individual employee's analysis panel.";
  if (m.includes('fair') || m.includes('bias'))
    return "The **Bias & Fairness** tab shows demographic parity checks across Gender, Department, and Salary level. Our model currently achieves 98.2% demographic parity — well within acceptable thresholds.";
  if (m.includes('department'))
    return "You can compare department-level performance on the **Intelligence Hub** dashboard. The Department Efficiency chart shows average performance scores per team.";
  if (m.includes('hello') || m.includes('hi') || m.includes('hey'))
    return "👋 Hi! I'm the EPI AI Assistant. I can help you understand employee performance predictions, explain SHAP values, identify at-risk employees, and navigate the dashboard. What would you like to know?";
  return "I'm here to help you understand your workforce data! Try asking me about top performers, at-risk employees, SHAP explanations, or fairness metrics. 🤖";
};

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "👋 Hello! I'm your **EPI AI Assistant**. Ask me anything about employee performance, SHAP explanations, or risk detection!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text = input) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botText = getBotResponse(text);
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
      setIsTyping(false);
    }, 900 + Math.random() * 600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  // Parse simple markdown-like bold text
  const renderText = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <>
      {/* FAB Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/40 z-40"
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 w-96 h-[580px] flex flex-col rounded-3xl overflow-hidden z-50"
            style={{
              background: 'rgba(8, 15, 30, 0.98)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.1)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))' }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">EPI AI Assistant</p>
                  <p className="text-emerald-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto scroll-hide p-4 space-y-4">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'bot' ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 'bg-white/10'}`}>
                    {msg.role === 'bot' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
                  </div>
                  <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'bot'
                      ? 'bg-white/5 text-slate-200 border border-white/5'
                      : 'bg-gradient-to-br from-blue-600/40 to-blue-500/30 text-white border border-blue-500/20'
                  }`}>
                    {renderText(msg.text)}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-1">
                    {[0, 1, 2].map(i => (
                      <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto scroll-hide border-t border-white/5">
              {QUICK_REPLIES.map((q, i) => (
                <button key={i} onClick={() => sendMessage(q)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 border border-white/5 hover:border-blue-500/30 transition-all whitespace-nowrap">
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-2xl px-4 py-2 focus-within:border-blue-500/30 transition-colors">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask about your workforce..."
                  className="flex-1 bg-transparent text-white text-sm placeholder-slate-500 outline-none"
                />
                <button onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center disabled:opacity-30 transition-opacity">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
