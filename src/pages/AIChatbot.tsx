import { Link } from 'react-router-dom';
import { MessageSquare, Bot, MessageCircle, HelpCircle, Check, ArrowRight, Cpu } from 'lucide-react';

export default function AIChatbot() {
  const botFeatures = [
    {
      title: '24/7 Customer Support',
      desc: 'Let our intelligent AI agent answer common queries, resolve simple tickets, and triage customer problems instantly.',
      icon: <Bot className="w-5 h-5 text-indigo-500" />,
    },
    {
      title: 'WhatsApp Business API Integration',
      desc: 'Connect the AI chatbot directly to WhatsApp. Keep customer conversations going on their favorite messaging app.',
      icon: <MessageCircle className="w-5 h-5 text-green-500" />,
    },
    {
      title: 'Dynamic Live Agent Handoff',
      desc: 'Detect customer frustration or high-value leads automatically, transferring conversations seamlessly to human agents.',
      icon: <HelpCircle className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Knowledge Base Training',
      desc: 'Paste a website link or upload your help documentation, and watch the AI learn to support your product in seconds.',
      icon: <Cpu className="w-5 h-5 text-accent" />,
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <MessageSquare className="w-4 h-4 text-indigo-500" />
            <span className="text-xs font-semibold text-text-muted">AI CUSTOMER SUPPORT CHATBOT</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Resolve 70% of Customer Tickets Automatically
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            Delight customers with instant, accurate answers on your website, app, or WhatsApp. Easily hand over custom tickets to human support when needed.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/register" className="px-6 py-3 rounded-xl bg-secondary text-white font-semibold text-sm hover:shadow-lg transition-all">
              Launch Bot Free
            </Link>
            <Link to="/contact" className="px-6 py-3 rounded-xl border border-card-border glass font-semibold text-sm hover:bg-secondary/5 transition-colors">
              Request WhatsApp API
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {botFeatures.map((feat, idx) => (
            <div key={idx} className="glass border border-card-border p-8 rounded-3xl relative overflow-hidden group hover:border-secondary/35 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-background border border-card-border flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-text-main mb-2">{feat.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Visual Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h2 className="text-3xl font-bold tracking-tight">Train Your Bot on Documents in Seconds</h2>
            <p className="text-text-muted text-sm leading-relaxed">
              Simply upload PDF user guides or link your public FAQ website. Our vector search engine splits, indexes, and primes the AI to respond instantly without custom coding.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Context-aware answers that prevent AI hallucinations</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Collect lead info: Names, Phone numbers, Booked appointments</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Pre-written prompt guardrails to maintain brand safety</span>
              </div>
            </div>
            <Link to="/register" className="inline-flex items-center space-x-2 text-secondary font-bold hover:underline pt-2">
              <span>View Training Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="glass border border-card-border p-6 rounded-3xl relative">
            <div className="rounded-2xl bg-slate-900/60 p-5 text-left space-y-4">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">AI Training Dashboard</h4>
              <div className="p-4 rounded-xl bg-background border border-card-border space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-text-main">knowledge_base.pdf</span>
                  <span className="text-[10px] text-accent bg-accent/15 px-2 py-0.5 rounded font-semibold">Trained</span>
                </div>
                <div className="w-full bg-card-border rounded-full h-1.5">
                  <div className="bg-accent h-1.5 rounded-full w-full" />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-background border border-card-border space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-text-main">https://docs.aether.io/faq</span>
                  <span className="text-[10px] text-accent bg-accent/15 px-2 py-0.5 rounded font-semibold">Trained</span>
                </div>
                <div className="w-full bg-card-border rounded-full h-1.5">
                  <div className="bg-accent h-1.5 rounded-full w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
