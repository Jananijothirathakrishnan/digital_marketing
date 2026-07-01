import { useState } from 'react';
import { Plus, Send, Sparkles, User, ShieldAlert } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface ChatSession {
  id: string;
  client: string;
  status: 'bot' | 'human';
  lastMessage: string;
  messages: { sender: 'bot' | 'user' | 'agent'; text: string }[];
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function AIChatbotModule() {
  // Inbox active chat sessions
  const [sessions, setSessions] = useState<ChatSession[]>([
    {
      id: '1',
      client: 'Alex Mercer',
      status: 'bot',
      lastMessage: 'Does the Professional plan include custom webhook triggers?',
      messages: [
        { sender: 'user', text: 'Hi, I need help deciding on a plan.' },
        { sender: 'bot', text: "Hello! I can guide you. We have Starter ($29/mo) and Professional ($79/mo) plans. What features do you need?" },
        { sender: 'user', text: 'Does the Professional plan include custom webhook triggers?' },
      ],
    },
    {
      id: '2',
      client: 'Acme Procurement',
      status: 'human',
      lastMessage: 'Transferring to human: Billing discrepancy on invoice #1024',
      messages: [
        { sender: 'user', text: 'Invoice #1024 lists 18% GST instead of our tax-exempt code.' },
        { sender: 'bot', text: 'I apologize. Let me transfer you to a billing representative.' },
      ],
    },
  ]);

  const [activeSessionId, setActiveSessionId] = useState('1');
  const [agentInput, setAgentInput] = useState('');

  // Knowledge base items state
  const [faqs, setFaqs] = useState<FAQItem[]>([
    { id: '1', question: 'What is the refund policy?', answer: 'We offer a full refund within 30 days of subscription purchase.' },
    { id: '2', question: 'Can I pay in Indian Rupees?', answer: 'Yes! Aether calculates localized CGST/SGST and billing totals in INR (₹) dynamically.' },
  ]);

  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  // Handover status update
  const toggleHandoff = (sessionId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: s.status === 'bot' ? 'human' : 'bot' } : s))
    );
  };

  // Agent manual reply
  const handleAgentReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentInput.trim()) return;

    setSessions((prev) =>
      prev.map((s) => {
        if (s.id === activeSessionId) {
          const updatedMsgs = [...s.messages, { sender: 'agent' as const, text: agentInput }];
          return {
            ...s,
            messages: updatedMsgs,
            lastMessage: agentInput,
          };
        }
        return s;
      })
    );
    setAgentInput('');
  };

  // Add training item
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    const newItem: FAQItem = {
      id: Math.random().toString(),
      question: newQuestion,
      answer: newAnswer,
    };

    setFaqs((prev) => [newItem, ...prev]);
    setNewQuestion('');
    setNewAnswer('');
  };

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  // Performance data mock
  const volumeData = [
    { day: 'Mon', handledByBot: 142, handedToAgent: 23 },
    { day: 'Tue', handledByBot: 156, handedToAgent: 19 },
    { day: 'Wed', handledByBot: 180, handedToAgent: 34 },
    { day: 'Thu', handledByBot: 192, handedToAgent: 28 },
    { day: 'Fri', handledByBot: 165, handedToAgent: 22 },
  ];

  return (
    <div className="space-y-8 text-left font-sans">
      {/* Bot KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Bot Resolve Rate</span>
          <h2 className="text-3xl font-bold text-accent">85.4%</h2>
          <span className="text-xs text-text-muted mt-1 block">Queries resolved without human help</span>
        </div>
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Active Chat Sessions</span>
          <h2 className="text-3xl font-bold text-secondary">{sessions.length}</h2>
          <span className="text-xs text-text-muted mt-1 block">In your inbox workspace</span>
        </div>
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Knowledge Docs Trained</span>
          <h2 className="text-3xl font-bold text-indigo-500">{faqs.length + 2}</h2>
          <span className="text-xs text-text-muted mt-1 block">FAQ sets & PDF sources</span>
        </div>
      </div>

      {/* Analytics chart */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-text-main">Weekly Chat Resolution Volume</h3>
          <span className="text-xs text-text-muted">Managed automatically by Aether Bot</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volumeData}>
              <XAxis dataKey="day" stroke="#9ca3af" fontSize={10} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
              <Tooltip />
              <Bar dataKey="handledByBot" fill="#3b82f6" name="Handled by Bot" radius={[4, 4, 0, 0]} />
              <Bar dataKey="handedToAgent" fill="#ef4444" name="Handover to Agent" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Chat Inbox Takeover */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Inbox Sidebar List */}
        <div className="glass border border-card-border p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-text-main mb-4">Conversation Inbox</h3>
            <div className="space-y-3">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setActiveSessionId(s.id)}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                    activeSessionId === s.id
                      ? 'bg-secondary/10 border-secondary'
                      : 'bg-background/40 border-card-border hover:bg-secondary/5'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold">{s.client}</span>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      s.status === 'bot' ? 'bg-blue-500/20 text-blue-500' : 'bg-red-500/20 text-red-500'
                    }`}>
                      {s.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-[10px] truncate">{s.lastMessage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Window Frame */}
        <div className="lg:col-span-2 glass border border-card-border p-6 rounded-2xl flex flex-col h-[400px]">
          {activeSession ? (
            <>
              {/* Active Header */}
              <div className="flex justify-between items-center pb-4 border-b border-card-border/50">
                <div>
                  <h4 className="font-bold text-xs">{activeSession.client}</h4>
                  <span className="text-[10px] text-text-muted">
                    Managed by: {activeSession.status === 'bot' ? 'AI Bot' : 'Live Human Agent'}
                  </span>
                </div>
                <button
                  onClick={() => toggleHandoff(activeSession.id)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                    activeSession.status === 'bot'
                      ? 'bg-red-500/10 border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                      : 'bg-blue-500/10 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white'
                  }`}
                >
                  {activeSession.status === 'bot' ? 'Request Agent Takeover' : 'Release back to Bot'}
                </button>
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto py-4 space-y-3.5 no-scrollbar">
                {activeSession.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start space-x-2.5 ${
                      m.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                      m.sender === 'user'
                        ? 'bg-secondary text-white'
                        : 'bg-indigo-500/20 text-indigo-500'
                    }`}>
                      {m.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-xs max-w-[70%] ${
                      m.sender === 'user'
                        ? 'bg-secondary text-white rounded-tr-none'
                        : 'glass border border-card-border text-text-main rounded-tl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              {activeSession.status === 'human' ? (
                <form onSubmit={handleAgentReply} className="flex items-center space-x-2 border-t border-card-border/50 pt-3">
                  <input
                    type="text"
                    placeholder="Type reply as live agent..."
                    value={agentInput}
                    onChange={(e) => setAgentInput(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-xs px-2 text-text-main"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-secondary text-white hover:brightness-105"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="border-t border-card-border/50 pt-3 text-center text-[10px] text-text-muted flex justify-center items-center space-x-1.5">
                  <ShieldAlert className="w-4 h-4 text-blue-500" />
                  <span>Take over session above to talk directly with the client.</span>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-text-muted">
              Select a conversation to view chat logs
            </div>
          )}
        </div>
      </div>

      {/* AI Training Base */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-6">
        <div>
          <h3 className="text-base font-bold text-text-main">AI Training FAQ Bank</h3>
          <p className="text-text-muted text-xs">Add question chips that chatbot matches automatically.</p>
        </div>

        <form onSubmit={handleAddFaq} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/10 dark:bg-slate-950/15 p-4 rounded-xl border border-card-border">
          <input
            type="text"
            required
            placeholder="FAQ Question"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <input
            type="text"
            required
            placeholder="FAQ Answer response"
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <button
            type="submit"
            className="py-2 rounded-lg bg-secondary text-white font-semibold text-xs flex items-center justify-center space-x-1 hover:brightness-105"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add FAQ Rule</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="p-4 rounded-xl bg-background/50 border border-card-border text-xs space-y-2">
              <div className="font-bold text-text-main flex items-start">
                <span className="text-secondary mr-1.5 shrink-0">Q:</span>
                <span>{faq.question}</span>
              </div>
              <p className="text-text-muted text-[11px] ml-4 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
